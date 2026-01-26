import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Profile } from '../lib/types/database.types';

interface PartnerCardProps {
  partner: Profile | null;
  onInvitePress?: () => void;
  onPartnerPress?: () => void;
  compact?: boolean;
}

export function PartnerCard({ partner, onInvitePress, onPartnerPress, compact = false }: PartnerCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // No partner linked yet
  if (!partner) {
    return (
      <TouchableOpacity
        style={[
          styles.card,
          styles.emptyCard,
          isDark && styles.cardDark,
          compact && styles.cardCompact,
        ]}
        onPress={onInvitePress}
        activeOpacity={0.7}
      >
        <View style={[styles.emptyIconContainer, isDark && styles.emptyIconContainerDark]}>
          <FontAwesome name="user-plus" size={compact ? 20 : 24} color="#6B46C1" />
        </View>
        <View style={styles.emptyContent}>
          <Text style={[styles.emptyTitle, isDark && styles.textDark, compact && styles.textCompact]}>
            Invite Your Partner
          </Text>
          {!compact && (
            <Text style={[styles.emptySubtitle, isDark && styles.textMutedDark]}>
              Share household tasks together
            </Text>
          )}
        </View>
        <FontAwesome name="chevron-right" size={16} color={isDark ? '#A0AEC0' : '#CBD5E0'} />
      </TouchableOpacity>
    );
  }

  // Partner linked
  const initials = getInitials(partner.full_name);

  return (
    <TouchableOpacity
      style={[styles.card, isDark && styles.cardDark, compact && styles.cardCompact]}
      onPress={onPartnerPress}
      activeOpacity={0.7}
    >
      <View style={[styles.avatar, compact && styles.avatarCompact]}>
        {partner.avatar_url ? (
          // If we had an image component, we'd use it here
          <Text style={styles.avatarText}>{initials}</Text>
        ) : (
          <Text style={styles.avatarText}>{initials}</Text>
        )}
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, isDark && styles.textDark, compact && styles.textCompact]}>
          {partner.full_name || 'Partner'}
        </Text>
        {!compact && (
          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <Text style={[styles.statusText, isDark && styles.textMutedDark]}>
              Linked
            </Text>
          </View>
        )}
      </View>
      <FontAwesome name="chevron-right" size={16} color={isDark ? '#A0AEC0' : '#CBD5E0'} />
    </TouchableOpacity>
  );
}

interface PartnerSummaryProps {
  partner: Profile | null;
  taskCount?: number;
  completedToday?: number;
}

export function PartnerSummary({ partner, taskCount = 0, completedToday = 0 }: PartnerSummaryProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  if (!partner) {
    return null;
  }

  const initials = getInitials(partner.full_name);

  return (
    <View style={[styles.summaryCard, isDark && styles.summaryCardDark]}>
      <View style={styles.summaryHeader}>
        <View style={styles.summaryAvatar}>
          <Text style={styles.summaryAvatarText}>{initials}</Text>
        </View>
        <Text style={[styles.summaryName, isDark && styles.textDark]}>
          {partner.full_name?.split(' ')[0] || 'Partner'}
        </Text>
      </View>
      <View style={styles.summaryStats}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, isDark && styles.textDark]}>{taskCount}</Text>
          <Text style={[styles.statLabel, isDark && styles.textMutedDark]}>Tasks</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: '#48BB78' }]}>{completedToday}</Text>
          <Text style={[styles.statLabel, isDark && styles.textMutedDark]}>Done Today</Text>
        </View>
      </View>
    </View>
  );
}

function getInitials(name: string | null): string {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  cardDark: {
    backgroundColor: '#2D3748',
  },
  cardCompact: {
    padding: 12,
  },
  emptyCard: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E9D8FD',
  },
  emptyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3E8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyIconContainerDark: {
    backgroundColor: '#44337A',
  },
  emptyContent: {
    flex: 1,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 2,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#718096',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6B46C1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCompact: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A202C',
  },
  textCompact: {
    fontSize: 14,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#48BB78',
  },
  statusText: {
    fontSize: 13,
    color: '#718096',
  },
  textDark: {
    color: '#FFFFFF',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },

  // Summary card styles
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  summaryCardDark: {
    backgroundColor: '#2D3748',
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  summaryAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#6B46C1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryAvatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  summaryName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A202C',
  },
  summaryStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A202C',
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E2E8F0',
  },
});
