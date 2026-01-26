import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/lib/stores/auth';
import { useHouseholdStore } from '@/lib/stores/household';
import { usePartnerStore } from '@/lib/stores/partner';
import { useColorScheme } from 'react-native';
import { useEffect } from 'react';
import { PartnerCard } from '@/components/PartnerCard';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === 'dark';

  const profile = useAuthStore((state) => state.profile);
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  const household = useHouseholdStore((state) => state.household);
  const { partner, fetchPartner } = usePartnerStore();

  useEffect(() => {
    if (profile?.partner_id) {
      fetchPartner();
    }
  }, [profile?.partner_id]);

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textMutedDark]}>
          ACCOUNT
        </Text>
        <View style={[styles.card, isDark && styles.cardDark]}>
          <TouchableOpacity style={styles.row}>
            <Text style={[styles.rowLabel, isDark && styles.textDark]}>
              Name
            </Text>
            <Text style={[styles.rowValue, isDark && styles.textMutedDark]}>
              {profile?.full_name || 'Not set'}
            </Text>
          </TouchableOpacity>
          <View style={[styles.divider, isDark && styles.dividerDark]} />
          <TouchableOpacity style={styles.row}>
            <Text style={[styles.rowLabel, isDark && styles.textDark]}>
              Email
            </Text>
            <Text style={[styles.rowValue, isDark && styles.textMutedDark]}>
              {user?.email}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textMutedDark]}>
          HOUSEHOLD
        </Text>
        <View style={[styles.card, isDark && styles.cardDark]}>
          {household ? (
            <>
              <TouchableOpacity style={styles.row}>
                <Text style={[styles.rowLabel, isDark && styles.textDark]}>
                  Household Name
                </Text>
                <Text style={[styles.rowValue, isDark && styles.textMutedDark]}>
                  {household.name}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.row}
              onPress={() => router.push('/modal')}
            >
              <Text style={[styles.rowLabel, isDark && styles.textDark]}>
                Create Household
              </Text>
              <Text style={[styles.rowValue, isDark && styles.textMutedDark]}>
                →
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Partner Section */}
      {household && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark && styles.textMutedDark]}>
            PARTNER
          </Text>
          <PartnerCard
            partner={partner}
            onInvitePress={() => router.push('/partner/invite')}
            onPartnerPress={() => {
              // TODO: Navigate to partner profile
            }}
          />
        </View>
      )}

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textMutedDark]}>
          APP
        </Text>
        <View style={[styles.card, isDark && styles.cardDark]}>
          <TouchableOpacity style={styles.row}>
            <Text style={[styles.rowLabel, isDark && styles.textDark]}>
              Notifications
            </Text>
            <Text style={[styles.rowValue, isDark && styles.textMutedDark]}>
              →
            </Text>
          </TouchableOpacity>
          <View style={[styles.divider, isDark && styles.dividerDark]} />
          <TouchableOpacity style={styles.row}>
            <Text style={[styles.rowLabel, isDark && styles.textDark]}>
              Privacy Policy
            </Text>
            <Text style={[styles.rowValue, isDark && styles.textMutedDark]}>
              →
            </Text>
          </TouchableOpacity>
          <View style={[styles.divider, isDark && styles.dividerDark]} />
          <TouchableOpacity style={styles.row}>
            <Text style={[styles.rowLabel, isDark && styles.textDark]}>
              About HOO
            </Text>
            <Text style={[styles.rowValue, isDark && styles.textMutedDark]}>
              v0.1.0
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.signOutButton, isDark && styles.signOutButtonDark]}
        onPress={handleSignOut}
      >
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={[styles.footerText, isDark && styles.textMutedDark]}>
          HOO - Run your home together
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFAF0',
  },
  containerDark: {
    backgroundColor: '#1A202C',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#718096',
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardDark: {
    backgroundColor: '#2D3748',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowLabel: {
    fontSize: 16,
    color: '#1A202C',
  },
  rowValue: {
    fontSize: 16,
    color: '#718096',
  },
  textDark: {
    color: '#F7FAFC',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginLeft: 16,
  },
  dividerDark: {
    backgroundColor: '#4A5568',
  },
  signOutButton: {
    marginHorizontal: 20,
    marginTop: 32,
    backgroundColor: '#FED7D7',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  signOutButtonDark: {
    backgroundColor: '#742A2A',
  },
  signOutText: {
    color: '#C53030',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 12,
    color: '#A0AEC0',
  },
});
