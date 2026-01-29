// components/insights/BurnoutRiskCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeStore } from '@/lib/stores/theme';
import { AIInsights, AIRecommendation } from '@/lib/types/database.types';
import { brand } from '@/constants/Colors';

// Optional: import from insights store when available
// import { useInsightsStore } from '@/lib/stores/insights';

interface BurnoutRiskCardProps {
  // Can pass insights directly or let component fetch from store
  insights?: AIInsights | null;
  // Allow overriding burnout risk and recommendation for testing
  burnoutRisk?: number;
  topRecommendation?: AIRecommendation | null;
}

const RISK_CONFIG = {
  low: {
    color: brand.accent, // Olive - positive
    icon: '✅',
    title: 'Healthy Balance',
    message: 'Your household task load is sustainable. Great teamwork!',
  },
  medium: {
    color: brand.secondary, // Dusty Blue - attention
    icon: '💡',
    title: 'Room for Improvement',
    message: 'Task distribution is slightly uneven. A small adjustment could help.',
  },
  high: {
    color: brand.coral, // Terracotta - warning
    icon: '⚡',
    title: 'Consider Rebalancing',
    message: 'One partner is carrying a heavier load. Time for a conversation?',
  },
};

function getRiskLevel(risk: number): 'low' | 'medium' | 'high' {
  if (risk < 0.3) return 'low';
  if (risk < 0.6) return 'medium';
  return 'high';
}

export function BurnoutRiskCard({
  insights,
  burnoutRisk: propBurnoutRisk,
  topRecommendation: propRecommendation,
}: BurnoutRiskCardProps) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  // Try to get insights from store if not provided
  let storeInsights: AIInsights | null = null;
  try {
    // Dynamic import to handle case when store doesn't exist yet
    const { useInsightsStore } = require('@/lib/stores/insights');
    storeInsights = useInsightsStore.getState().getLatestInsights?.() ?? null;
  } catch {
    // Store not available yet - use props only
  }

  const effectiveInsights = insights ?? storeInsights;

  // Determine values from props or insights
  const risk = propBurnoutRisk ?? effectiveInsights?.burnout_risk ?? 0.5;
  const riskLevel = getRiskLevel(risk);
  const topRecommendation = propRecommendation ?? effectiveInsights?.recommendations?.[0] ?? null;

  const levelConfig = RISK_CONFIG[riskLevel];

  return (
    <View style={[styles.card, { borderLeftColor: levelConfig.color }, isDark && styles.cardDark]}>
      <View style={styles.header}>
        <Text style={styles.icon}>{levelConfig.icon}</Text>
        <Text style={[styles.title, { color: levelConfig.color }]}>
          {levelConfig.title}
        </Text>
      </View>

      <Text style={[styles.message, isDark && styles.textDark]}>
        {levelConfig.message}
      </Text>

      {/* Risk meter visualization - inverted: lower risk = fuller meter */}
      <View style={styles.meterContainer}>
        <Text style={[styles.meterLabel, isDark && styles.textMutedDark]}>
          Balance Health
        </Text>
        <View style={[styles.meterTrack, isDark && styles.trackDark]}>
          <View
            style={[
              styles.meterFill,
              {
                width: `${(1 - risk) * 100}%`,
                backgroundColor: levelConfig.color,
              },
            ]}
          />
        </View>
        <View style={styles.meterLabels}>
          <Text style={[styles.meterEndLabel, isDark && styles.textMutedDark]}>
            Needs Work
          </Text>
          <Text style={[styles.meterEndLabel, isDark && styles.textMutedDark]}>
            Balanced
          </Text>
        </View>
      </View>

      {/* Top recommendation if available */}
      {topRecommendation && (
        <View style={[styles.recommendation, isDark && styles.recommendationDark]}>
          <Text style={[styles.recTitle, isDark && styles.textDark]}>
            💡 Suggestion
          </Text>
          <Text style={[styles.recText, isDark && styles.textMutedDark]}>
            {topRecommendation.reason}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    marginBottom: 16,
  },
  cardDark: {
    backgroundColor: '#3D2E25',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 20,
    marginRight: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  message: {
    fontSize: 14,
    color: '#3D3229',
    marginBottom: 16,
    lineHeight: 20,
  },
  textDark: {
    color: '#FDF8F5',
  },
  textMutedDark: {
    color: '#A89888',
  },
  meterContainer: {
    marginBottom: 16,
  },
  meterLabel: {
    fontSize: 12,
    color: '#8A7F76',
    marginBottom: 6,
    fontWeight: '500',
  },
  meterTrack: {
    height: 8,
    backgroundColor: '#E8E0D9',
    borderRadius: 4,
    overflow: 'hidden',
  },
  trackDark: {
    backgroundColor: '#5A483D',
  },
  meterFill: {
    height: '100%',
    borderRadius: 4,
  },
  meterLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  meterEndLabel: {
    fontSize: 10,
    color: '#8A7F76',
  },
  recommendation: {
    backgroundColor: '#F5EEEB',
    padding: 12,
    borderRadius: 12,
  },
  recommendationDark: {
    backgroundColor: '#2D1F17',
  },
  recTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 4,
  },
  recText: {
    fontSize: 13,
    color: '#5A483D',
    lineHeight: 18,
  },
});
