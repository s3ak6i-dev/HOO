import { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/lib/stores/auth';
import { useHouseholdStore } from '@/lib/stores/household';
import { useColorScheme } from '@/components/useColorScheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  const profile = useAuthStore((state) => state.profile);
  const user = useAuthStore((state) => state.user);

  const household = useHouseholdStore((state) => state.household);
  const fetchHousehold = useHouseholdStore((state) => state.fetchHousehold);

  useEffect(() => {
    if (profile?.household_id) {
      fetchHousehold();
    }
  }, [profile?.household_id]);

  const isDark = colorScheme === 'dark';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Text style={[styles.greeting, isDark && styles.textDark]}>
          {getGreeting()}, {firstName}!
        </Text>
        {household ? (
          <Text style={[styles.householdName, isDark && styles.textMutedDark]}>
            {household.name}
          </Text>
        ) : (
          <TouchableOpacity
            style={styles.setupHouseholdButton}
            onPress={() => router.push('/modal')}
          >
            <Text style={styles.setupHouseholdText}>
              Set up your household →
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.content}>
        {household ? (
          <>
            <View style={[styles.card, isDark && styles.cardDark]}>
              <Text style={[styles.cardTitle, isDark && styles.textDark]}>
                Today's Tasks
              </Text>
              <Text style={[styles.cardSubtitle, isDark && styles.textMutedDark]}>
                No tasks yet. Add your first task!
              </Text>
            </View>

            <View style={[styles.card, isDark && styles.cardDark]}>
              <Text style={[styles.cardTitle, isDark && styles.textDark]}>
                Mental Load Balance
              </Text>
              <View style={styles.balanceBar}>
                <View style={[styles.balanceFill, { width: '50%' }]} />
              </View>
              <Text style={[styles.balanceText, isDark && styles.textMutedDark]}>
                Perfectly balanced
              </Text>
            </View>
          </>
        ) : (
          <View style={[styles.emptyState, isDark && styles.cardDark]}>
            <Text style={styles.emptyIcon}>🏠</Text>
            <Text style={[styles.emptyTitle, isDark && styles.textDark]}>
              Welcome to HOO
            </Text>
            <Text style={[styles.emptyDescription, isDark && styles.textMutedDark]}>
              Set up your household to start managing tasks with your partner.
            </Text>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => router.push('/modal')}
            >
              <Text style={styles.createButtonText}>Create Household</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A202C',
  },
  textDark: {
    color: '#F7FAFC',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  householdName: {
    fontSize: 16,
    color: '#718096',
    marginTop: 4,
  },
  setupHouseholdButton: {
    marginTop: 8,
  },
  setupHouseholdText: {
    color: '#6B46C1',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#2D3748',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#718096',
  },
  balanceBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    marginVertical: 12,
    overflow: 'hidden',
  },
  balanceFill: {
    height: '100%',
    backgroundColor: '#6B46C1',
    borderRadius: 4,
  },
  balanceText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  createButton: {
    backgroundColor: '#6B46C1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
