import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Share,
  useColorScheme,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { usePartnerStore } from '../../lib/stores/partner';
import { useHouseholdStore } from '../../lib/stores/household';
import { sendInviteEmail, sendInviteSMS, createInviteLink } from '../../lib/services/invitation';

export default function InvitePartnerScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const { invitePartner, isLoading } = usePartnerStore();
  const { household } = useHouseholdStore();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inviteCode, setInviteCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCreateInvite = async () => {
    setError(null);

    if (!email && !phone) {
      // Create invite without contact info (for sharing link)
      const result = await invitePartner();
      if (result.error) {
        setError(result.error);
        return;
      }
      setInviteCode(result.inviteCode);
      return;
    }

    const result = await invitePartner(email || undefined, phone || undefined);
    if (result.error) {
      setError(result.error);
      return;
    }
    setInviteCode(result.inviteCode);
  };

  const handleShareLink = async () => {
    if (!inviteCode || !household) return;

    const inviteLink = createInviteLink(inviteCode);
    const message = `Join my household "${household.name}" on HOO! Click here to accept: ${inviteLink}`;

    try {
      await Share.share({
        message,
        title: 'Invite to HOO',
      });
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleSendEmail = async () => {
    if (!inviteCode || !email || !household) return;

    const sent = await sendInviteEmail(email, inviteCode, household.name);
    if (sent) {
      Alert.alert('Email Client Opened', 'Complete sending the invitation in your email app.');
    } else {
      Alert.alert('Error', 'Could not open email client.');
    }
  };

  const handleSendSMS = async () => {
    if (!inviteCode || !phone || !household) return;

    const sent = await sendInviteSMS(phone, inviteCode, household.name);
    if (!sent) {
      Alert.alert('Error', 'Could not send SMS. Please share the link manually.');
    }
  };

  const handleCopyCode = () => {
    if (!inviteCode) return;
    // In React Native, we'd use Clipboard
    Alert.alert('Invite Code', `Your invite code is: ${inviteCode}\n\nShare this code with your partner.`);
  };

  // Show success screen after invite is created
  if (inviteCode) {
    const inviteLink = createInviteLink(inviteCode);

    return (
      <SafeAreaView style={[styles.container, isDark && styles.containerDark]} edges={['bottom']}>
        <Stack.Screen
          options={{
            title: 'Invite Sent',
            headerStyle: { backgroundColor: isDark ? '#1A202C' : '#FFFFFF' },
            headerTintColor: isDark ? '#FFFFFF' : '#1A202C',
          }}
        />

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.successIcon}>
            <FontAwesome name="check-circle" size={64} color="#48BB78" />
          </View>

          <Text style={[styles.successTitle, isDark && styles.textDark]}>
            Invitation Created!
          </Text>

          <Text style={[styles.successSubtitle, isDark && styles.textMutedDark]}>
            Share this invitation with your partner
          </Text>

          {/* Invite Code Display */}
          <View style={[styles.codeContainer, isDark && styles.codeContainerDark]}>
            <Text style={[styles.codeLabel, isDark && styles.textMutedDark]}>Invite Code</Text>
            <Text style={[styles.codeText, isDark && styles.textDark]}>{inviteCode}</Text>
            <TouchableOpacity style={styles.copyButton} onPress={handleCopyCode}>
              <FontAwesome name="copy" size={16} color="#6B46C1" />
              <Text style={styles.copyButtonText}>Copy Code</Text>
            </TouchableOpacity>
          </View>

          {/* Share Options */}
          <View style={styles.shareSection}>
            <Text style={[styles.shareLabel, isDark && styles.textMutedDark]}>Share via</Text>

            <View style={styles.shareButtons}>
              <TouchableOpacity
                style={[styles.shareButton, styles.shareButtonPrimary]}
                onPress={handleShareLink}
              >
                <FontAwesome name="share-alt" size={20} color="#FFFFFF" />
                <Text style={styles.shareButtonTextPrimary}>Share Link</Text>
              </TouchableOpacity>

              {email && (
                <TouchableOpacity
                  style={[styles.shareButton, isDark && styles.shareButtonDark]}
                  onPress={handleSendEmail}
                >
                  <FontAwesome name="envelope" size={20} color={isDark ? '#FFFFFF' : '#4A5568'} />
                  <Text style={[styles.shareButtonText, isDark && styles.textDark]}>Email</Text>
                </TouchableOpacity>
              )}

              {phone && (
                <TouchableOpacity
                  style={[styles.shareButton, isDark && styles.shareButtonDark]}
                  onPress={handleSendSMS}
                >
                  <FontAwesome name="comment" size={20} color={isDark ? '#FFFFFF' : '#4A5568'} />
                  <Text style={[styles.shareButtonText, isDark && styles.textDark]}>SMS</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Instructions */}
          <View style={[styles.instructions, isDark && styles.instructionsDark]}>
            <Text style={[styles.instructionsTitle, isDark && styles.textDark]}>
              What happens next?
            </Text>
            <Text style={[styles.instructionsText, isDark && styles.textMutedDark]}>
              1. Your partner downloads HOO and creates an account{'\n'}
              2. They tap the invite link or enter the code{'\n'}
              3. You'll both be connected to the same household!
            </Text>
            <Text style={[styles.expiryNote, isDark && styles.textMutedDark]}>
              This invitation expires in 7 days.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.doneButton}
            onPress={() => router.back()}
          >
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Initial form to create invite
  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: 'Invite Partner',
          headerStyle: { backgroundColor: isDark ? '#1A202C' : '#FFFFFF' },
          headerTintColor: isDark ? '#FFFFFF' : '#1A202C',
        }}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <FontAwesome name="users" size={32} color="#6B46C1" />
          </View>
          <Text style={[styles.title, isDark && styles.textDark]}>
            Invite Your Partner
          </Text>
          <Text style={[styles.subtitle, isDark && styles.textMutedDark]}>
            Share household responsibilities together. Enter their contact info or just create a shareable link.
          </Text>
        </View>

        {error && (
          <View style={styles.errorContainer}>
            <FontAwesome name="exclamation-circle" size={16} color="#E53E3E" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, isDark && styles.textDark]}>Partner's Email (optional)</Text>
          <View style={[styles.inputContainer, isDark && styles.inputContainerDark]}>
            <FontAwesome name="envelope" size={18} color={isDark ? '#A0AEC0' : '#A0AEC0'} />
            <TextInput
              style={[styles.input, isDark && styles.inputDark]}
              placeholder="partner@email.com"
              placeholderTextColor={isDark ? '#718096' : '#A0AEC0'}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* Phone Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, isDark && styles.textDark]}>Partner's Phone (optional)</Text>
          <View style={[styles.inputContainer, isDark && styles.inputContainerDark]}>
            <FontAwesome name="phone" size={18} color={isDark ? '#A0AEC0' : '#A0AEC0'} />
            <TextInput
              style={[styles.input, isDark && styles.inputDark]}
              placeholder="+91 98765 43210"
              placeholderTextColor={isDark ? '#718096' : '#A0AEC0'}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <Text style={[styles.hint, isDark && styles.textMutedDark]}>
          You can skip the contact info and just share a link instead.
        </Text>

        <TouchableOpacity
          style={[styles.createButton, isLoading && styles.createButtonDisabled]}
          onPress={handleCreateInvite}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <FontAwesome name="paper-plane" size={18} color="#FFFFFF" />
              <Text style={styles.createButtonText}>Create Invitation</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  containerDark: {
    backgroundColor: '#1A202C',
  },
  content: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#E9D8FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 22,
  },
  textDark: {
    color: '#FFFFFF',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FED7D7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
  },
  errorText: {
    color: '#C53030',
    fontSize: 14,
    flex: 1,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  inputContainerDark: {
    backgroundColor: '#2D3748',
    borderColor: '#4A5568',
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1A202C',
  },
  inputDark: {
    color: '#FFFFFF',
  },
  hint: {
    fontSize: 13,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 24,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B46C1',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
  },
  createButtonDisabled: {
    opacity: 0.7,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  // Success screen styles
  successIcon: {
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A202C',
    textAlign: 'center',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 15,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 32,
  },
  codeContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#E9D8FD',
  },
  codeContainerDark: {
    backgroundColor: '#2D3748',
    borderColor: '#6B46C1',
  },
  codeLabel: {
    fontSize: 12,
    color: '#718096',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  codeText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#6B46C1',
    letterSpacing: 4,
    marginBottom: 16,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  copyButtonText: {
    color: '#6B46C1',
    fontSize: 14,
    fontWeight: '600',
  },
  shareSection: {
    marginBottom: 24,
  },
  shareLabel: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 12,
    textAlign: 'center',
  },
  shareButtons: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#EDF2F7',
    gap: 8,
  },
  shareButtonDark: {
    backgroundColor: '#2D3748',
  },
  shareButtonPrimary: {
    backgroundColor: '#6B46C1',
  },
  shareButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
  },
  shareButtonTextPrimary: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  instructions: {
    backgroundColor: '#EBF8FF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  instructionsDark: {
    backgroundColor: '#2D3748',
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B6CB0',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: '#2C5282',
    lineHeight: 22,
  },
  expiryNote: {
    fontSize: 12,
    color: '#718096',
    marginTop: 12,
    fontStyle: 'italic',
  },
  doneButton: {
    backgroundColor: '#48BB78',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
