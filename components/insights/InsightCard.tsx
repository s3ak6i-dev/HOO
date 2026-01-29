// components/insights/InsightCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useThemeStore } from '@/lib/stores/theme';
import { AIPattern } from '@/lib/types/database.types';
import { brand } from '@/constants/Colors';

interface InsightCardProps {
  insight: AIPattern;
}

const SEVERITY_CONFIG = {
  low: {
    icon: 'lightbulb-o' as const,
    color: brand.accent, // Olive
    bgColor: '#8B9A4620',
    label: 'Observation',
  },
  medium: {
    icon: 'info-circle' as const,
    color: brand.secondary, // Dusty Blue
    bgColor: '#6B8CAE20',
    label: 'Worth Noting',
  },
  high: {
    icon: 'exclamation-circle' as const,
    color: brand.coral, // Terracotta
    bgColor: '#C75B3920',
    label: 'Attention',
  },
};

const PATTERN_ICONS: Record<string, keyof typeof FontAwesome.glyphMap> = {
  imbalance_trend: 'balance-scale',
  category_specialization: 'tags',
  velocity_change: 'line-chart',
  workload_spike: 'bolt',
  completion_pattern: 'check-circle',
};

export function InsightCard({ insight }: InsightCardProps) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  const config = SEVERITY_CONFIG[insight.severity] || SEVERITY_CONFIG.low;
  const patternIcon = PATTERN_ICONS[insight.type] || 'lightbulb-o';

  return (
    <View style={[styles.card, isDark && styles.cardDark]}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: config.bgColor }]}>
          <FontAwesome name={patternIcon} size={16} color={config.color} />
        </View>
        <View style={[styles.severityBadge, { backgroundColor: config.bgColor }]}>
          <Text style={[styles.severityText, { color: config.color }]}>
            {config.label}
          </Text>
        </View>
      </View>

      <Text style={[styles.description, isDark && styles.textDark]}>
        {insight.description}
      </Text>

      {/* Confidence indicator */}
      <View style={styles.confidenceRow}>
        <View style={[styles.confidenceTrack, isDark && styles.trackDark]}>
          <View
            style={[
              styles.confidenceFill,
              { width: `${insight.confidence * 100}%`, backgroundColor: config.color },
            ]}
          />
        </View>
        <Text style={[styles.confidenceLabel, isDark && styles.textMutedDark]}>
          {Math.round(insight.confidence * 100)}% confidence
        </Text>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  severityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 12,
    fontWeight: '500',
  },
  description: {
    fontSize: 15,
    color: '#3D3229',
    lineHeight: 22,
    marginBottom: 12,
  },
  textDark: {
    color: '#FDF8F5',
  },
  textMutedDark: {
    color: '#A89888',
  },
  confidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  confidenceTrack: {
    flex: 1,
    height: 4,
    backgroundColor: '#E8E0D9',
    borderRadius: 2,
    overflow: 'hidden',
  },
  trackDark: {
    backgroundColor: '#5A483D',
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 2,
  },
  confidenceLabel: {
    fontSize: 11,
    color: '#8A7F76',
    minWidth: 85,
  },
});
