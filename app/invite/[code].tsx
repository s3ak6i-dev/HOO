import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { usePartnerStore } from '../../lib/stores/partner';
import { useAuthStore } from '../../lib/stores/auth';
import { getInvitationByCode } from '../../lib/services/invitation';
import { supabase } from '../../lib/supabase';

export default function AcceptInviteScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { code } = useLocalSearchParams<{ code: string }>();

  const { user, profile } = useAuthStore();
  const { acceptInvitation, isLoading } = usePartnerStore();

  const [inviterName, setInviterName] = useState<string | null>(null);
  const [householdName, setHouseholdName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(true);
  const [isAccepted, setIsAccepted] = useState(false);

  useEffect(() => {
    validateInvitation();
  }, [code]);

  const validateInvitation = async () => {
    if (!code) {
      setError('Invalid invitation link');
      setIsValidating(false);
      return;
    }

    try {
      const { invitation, error: fetchError } = await getInvitationByCode(code);

      if (fetchError || !invitation) {
        setError(fetchError || 'Invitation not found or expired');
        setIsValidating(false);
        return;
      }

      // Get inviter's name
      const { data: inviterProfile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', invitation.invited_by)
        .single();

      // Get household name
      const { data: household } = await supabase
        .from('households')
        .select('name')
        .eq('id', invitation.household_id)
        .single();

      setInviterName(inviterProfile?.full_name || 'Someone');
      setHouseholdName(household?.name || 'their household');
      setIsValidating(false);
    } catch (err) {
      console.error('Error validating invitation:', err);
      setError('Failed to validate invitation');
      setIsValidating(false);
    }
  };

  const handleAccept = async () => {
    if (!code) return;

    // Check if user is logged in
    if (!user) {
      // Store the invite code and redirect to sign up
      router.replace(`/(auth)/sign-up?invite=${code}`);
      return;
    }

    // Check if user is already in a household
    if (profile?.household_id) {
      setError('You are already in a household. Leave your current household first.');
      return;
    }

    const result = await acceptInvitation(code);

    if (result.error) {
      setError(result.error);
      return;
    }

    setIsAccepted(true);
  };

  const handleGoHome = () => {
    router.replace('/(tabs)');
  };

  const handleSignIn = () => {
    router.push(`/(auth)/sign-in?invite=${code}`);
  };

  const handleSignUp = () => {
    router.push(`/(auth)/sign-up?invite=${code}`);
  };

  // Loading state
  if (isValidating) {
    return (
      <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#6B46C1" />
          <Text style={[styles.loadingText, isDark && styles.textMutedDark]}>
            Validating invitation...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (error && !isAccepted) {
    return (
      <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.centerContent}>
          <View style={styles.errorIcon}>
            <FontAwesome name="times-circle" size={64} color="#E53E3E" />
          </View>
          <Text style={[styles.errorTitle, isDark && styles.textDark]}>
            Invitation Error
          </Text>
          <Text style={[styles.errorMessage, isDark && styles.textMutedDark]}>
            {error}
          </Text>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Success state
  if (isAccepted) {
    return (
      <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.centerContent}>
          <View style={styles.successIcon}>
            <FontAwesome name="check-circle" size={80} color="#48BB78" />
          </View>
          <Text style={[styles.successTitle, isDark && styles.textDark]}>
            Welcome to the Family!
          </Text>
          <Text style={[styles.successMessage, isDark && styles.textMutedDark]}>
            You've joined {householdName}. You and {inviterName} can now manage your home together!
          </Text>
          <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
            <FontAwesome name="home" size={20} color="#FFFFFF" />
            <Text style={styles.homeButtonText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Invitation preview (not logged in or ready to accept)
  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <FontAwesome name="envelope-open" size={40} color="#6B46C1" />
          </View>
          <Text style={[styles.title, isDark && styles.textDark]}>
            You're Invited!
          </Text>
          <Text style={[styles.subtitle, isDark && styles.textMutedDark]}>
            {inviterName} has invited you to join
          </Text>
          <Text style={[styles.householdName, isDark && styles.textDark]}>
            "{householdName}"
          </Text>
        </View>

        <View style={[styles.infoCard, isDark && styles.infoCardDark]}>
          <FontAwesome name="info-circle" size={20} color="#3182CE" />
          <Text style={[styles.infoText, isDark && styles.textMutedDark]}>
            HOO helps couples manage their home together. Share tasks, track responsibilities, and reduce mental load.
          </Text>
        </View>

        {user ? (
          // User is logged in - show accept button
          <TouchableOpacity
            style={[styles.acceptButton, isLoading && styles.acceptButtonDisabled]}
            onPress={handleAccept}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <FontAwesome name="check" size={20} color="#FFFFFF" />
                <Text style={styles.acceptButtonText}>Accept Invitation</Text>
              </>
            )}
          </TouchableOpacity>
        ) : (
          // User not logged in - show sign in/up options
          <View style={styles.authOptions}>
            <Text style={[styles.authPrompt, isDark && styles.textMutedDark]}>
              Create an account or sign in to accept
            </Text>
            <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
              <FontAwesome name="user-plus" size={18} color="#FFFFFF" />
              <Text style={styles.signUpButtonText}>Create Account</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
              <Text style={[styles.signInButtonText, isDark && styles.textDark]}>
                Already have an account? Sign In
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity style={styles.declineButton} onPress={() => router.back()}>
          <Text style={[styles.declineButtonText, isDark && styles.textMutedDark]}>
            Decline Invitation
          </Text>
        </TouchableOpacity>
      </View>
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
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#E9D8FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 4,
  },
  householdName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6B46C1',
  },
  textDark: {
    color: '#FFFFFF',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#EBF8FF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    gap: 12,
    alignItems: 'flex-start',
  },
  infoCardDark: {
    backgroundColor: '#2D3748',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#2C5282',
    lineHeight: 20,
  },
  acceptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#48BB78',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
    marginBottom: 16,
  },
  acceptButtonDisabled: {
    opacity: 0.7,
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  authOptions: {
    marginBottom: 16,
  },
  authPrompt: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 16,
  },
  signUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B46C1',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
    marginBottom: 12,
  },
  signUpButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  signInButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  signInButtonText: {
    color: '#4A5568',
    fontSize: 15,
  },
  declineButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  declineButtonText: {
    color: '#718096',
    fontSize: 14,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#718096',
  },
  errorIcon: {
    marginBottom: 24,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 12,
  },
  errorMessage: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 32,
  },
  backButton: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#4A5568',
    fontSize: 16,
    fontWeight: '600',
  },
  successIcon: {
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 12,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  homeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B46C1',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    gap: 10,
  },
  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
