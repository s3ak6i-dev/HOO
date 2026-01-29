// components/insights/CategoryDeepDive.tsx
// Phase 9: Insights & Analytics Dashboard
//
// Expandable component for category-level analytics
// Shows summary collapsed, expands to reveal share distribution and trend chart

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useDerivedValue,
} from 'react-native-reanimated';
import { useThemeStore } from '@/lib/stores/theme';
import { useInsightsStore } from '@/lib/stores/insights';
import { CategoryTrendChart } from '@/components/charts/CategoryTrendChart';

const CATEGORY_CONFIG: Record<string, { label: string; icon: any; color: string }> = {
  logistics: { label: 'Logistics', icon: 'truck', color: '#6B8CAE' },
  sustenance: { label: 'Sustenance', icon: 'cutlery', color: '#8B9A46' },
  facilities: { label: 'Facilities', icon: 'home', color: '#C75B39' },
  finance: { label: 'Finance', icon: 'credit-card', color: '#D4A5A5' },
  other: { label: 'Other', icon: 'ellipsis-h', color: '#B8AFA9' },
};

interface CategoryDeepDiveProps {
  category: string;
}

export function CategoryDeepDive({ category }: CategoryDeepDiveProps) {
  const [expanded, setExpanded] = useState(false);
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  const getLatestSnapshot = useInsightsStore(state => state.getLatestSnapshot);
  const snapshot = getLatestSnapshot();

  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.other;
  const categoryData = snapshot?.category_breakdown?.[category];

  const completed = categoryData?.completed || 0;
  const myShare = categoryData?.my_share || 0.5;
  const avgTime = categoryData?.avg_time_hours || 0;

  // Animation for expand/collapse
  const rotation = useDerivedValue(() => {
    return withTiming(expanded ? 180 : 0, { duration: 200 });
  });

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const animatedContentStyle = useAnimatedStyle(() => ({
    height: withTiming(expanded ? 200 : 0, { duration: 200 }),
    opacity: withTiming(expanded ? 1 : 0, { duration: 200 }),
  }));

  return (
    <View style={[styles.card, isDark && styles.cardDark]}>
      <TouchableOpacity
        onPress={() => setExpanded(!expanded)}
        style={styles.header}
        activeOpacity={0.7}
      >
        <View style={styles.headerLeft}>
          <View style={[styles.iconContainer, { backgroundColor: config.color + '20' }]}>
            <FontAwesome name={config.icon} size={14} color={config.color} />
          </View>
          <Text style={[styles.categoryName, isDark && styles.textDark]}>
            {config.label}
          </Text>
        </View>

        <View style={styles.headerRight}>
          <Text style={[styles.completedCount, isDark && styles.textMutedDark]}>
            {completed} completed
          </Text>
          <Animated.View style={animatedIconStyle}>
            <FontAwesome
              name="chevron-down"
              size={12}
              color={isDark ? '#A89888' : '#8A7F76'}
            />
          </Animated.View>
        </View>
      </TouchableOpacity>

      <Animated.View style={[styles.content, animatedContentStyle]}>
        <View style={[styles.statsRow, isDark && styles.statsRowDark]}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: config.color }]}>
              {Math.round(myShare * 100)}%
            </Text>
            <Text style={[styles.statLabel, isDark && styles.textMutedDark]}>
              Your share
            </Text>
          </View>

          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: config.color }]}>
              {Math.round((1 - myShare) * 100)}%
            </Text>
            <Text style={[styles.statLabel, isDark && styles.textMutedDark]}>
              Partner's share
            </Text>
          </View>

          {avgTime > 0 && (
            <View style={styles.statItem}>
              <Text style={[styles.statValue, isDark && styles.textDark]}>
                {avgTime.toFixed(1)}h
              </Text>
              <Text style={[styles.statLabel, isDark && styles.textMutedDark]}>
                Avg. time
              </Text>
            </View>
          )}
        </View>

        {/* Mini trend chart */}
        <View style={styles.chartContainer}>
          <Text style={[styles.chartTitle, isDark && styles.textMutedDark]}>
            14-day trend
          </Text>
          <CategoryTrendChart category={category} days={14} height={100} color={config.color} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
  },
  cardDark: {
    backgroundColor: '#3D2E25',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#3D3229',
  },
  textDark: {
    color: '#FDF8F5',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  completedCount: {
    fontSize: 13,
    color: '#8A7F76',
  },
  textMutedDark: {
    color: '#A89888',
  },
  content: {
    paddingHorizontal: 14,
    overflow: 'hidden',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E8E0D9',
  },
  statsRowDark: {
    borderTopColor: '#5A483D',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3D3229',
  },
  statLabel: {
    fontSize: 11,
    color: '#8A7F76',
    marginTop: 2,
  },
  chartContainer: {
    marginTop: 8,
  },
  chartTitle: {
    fontSize: 11,
    color: '#8A7F76',
    marginBottom: 4,
  },
});
