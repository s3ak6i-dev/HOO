// components/insights/RecommendationCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useThemeStore } from '@/lib/stores/theme';
import { AIRecommendation } from '@/lib/types/database.types';
import { brand } from '@/constants/Colors';

interface RecommendationCardProps {
  recommendation: AIRecommendation;
  onDismiss?: () => void;
}

const IMPACT_CONFIG = {
  low: { color: '#8A7F76', label: 'Minor Impact' },
  medium: { color: brand.secondary, label: 'Good Impact' },
  high: { color: brand.primary, label: 'High Impact' },
};

const EASE_CONFIG: Record<string, { icon: keyof typeof FontAwesome.glyphMap; label: string }> = {
  easy: { icon: 'check', label: 'Quick Win' },
  medium: { icon: 'clock-o', label: 'Some Effort' },
  hard: { icon: 'wrench', label: 'Takes Work' },
};

export function RecommendationCard({ recommendation, onDismiss }: RecommendationCardProps) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  const impactConfig = IMPACT_CONFIG[recommendation.impact] || IMPACT_CONFIG.medium;
  const easeConfig = EASE_CONFIG[recommendation.ease] || EASE_CONFIG.medium;

  return (
    <View style={[styles.card, isDark && styles.cardDark]}>
      <View style={styles.header}>
        <View style={styles.actionBadge}>
          <FontAwesome name="lightbulb-o" size={14} color={brand.primary} />
          <Text style={styles.actionLabel}>Suggestion</Text>
        </View>
        {onDismiss && (
          <TouchableOpacity
            onPress={onDismiss}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Dismiss suggestion"
            accessibilityRole="button"
          >
            <FontAwesome name="times" size={16} color={isDark ? '#A89888' : '#8A7F76'} />
          </TouchableOpacity>
        )}
      </View>

      <Text style={[styles.action, isDark && styles.textDark]}>
        {recommendation.action}
      </Text>

      <Text style={[styles.reason, isDark && styles.textMutedDark]}>
        {recommendation.reason}
      </Text>

      <View style={styles.metaRow}>
        <View style={[styles.metaBadge, { backgroundColor: impactConfig.color + '20' }]}>
          <Text style={[styles.metaText, { color: impactConfig.color }]}>
            {impactConfig.label}
          </Text>
        </View>
        <View style={[styles.metaBadge, isDark && styles.badgeDark]}>
          <FontAwesome
            name={easeConfig.icon}
            size={10}
            color={isDark ? '#A89888' : '#8A7F76'}
          />
          <Text style={[styles.metaText, styles.easeText, isDark && styles.textMutedDark]}>
            {easeConfig.label}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardDark: {
    backgroundColor: '#3D2E25',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: brand.primary,
  },
  action: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 8,
  },
  textDark: {
    color: '#FDF8F5',
  },
  reason: {
    fontSize: 14,
    color: '#5A483D',
    lineHeight: 20,
    marginBottom: 12,
  },
  textMutedDark: {
    color: '#A89888',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#F5EEEB',
  },
  badgeDark: {
    backgroundColor: '#5A483D',
  },
  metaText: {
    fontSize: 11,
    fontWeight: '500',
  },
  easeText: {
    color: '#8A7F76',
  },
});
