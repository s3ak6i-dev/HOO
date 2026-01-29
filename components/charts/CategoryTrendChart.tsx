// CategoryTrendChart - Shows task completion by category over time
// Phase 9: Insights & Analytics Dashboard
//
// Mini bar chart for use within category deep-dive cards
// Compact format with category-specific colors

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CartesianChart, Bar } from 'victory-native';
import { format } from 'date-fns';
import { useThemeStore } from '@/lib/stores/theme';
import { useInsightsStore } from '@/lib/stores/insights';

interface CategoryTrendChartProps {
  category: string;
  days?: number;
  height?: number;
  color?: string;
}

// Category-specific colors matching the HOO brand palette
const CATEGORY_COLORS: Record<string, string> = {
  logistics: '#6B8CAE', // Dusty Blue (Secondary)
  sustenance: '#8B9A46', // Olive (Accent)
  facilities: '#C75B39', // Terracotta (Primary)
  finance: '#D4A5A5', // Dusty Rose (Wind Down)
  other: '#B8AFA9', // Warm Gray (Muted)
};

export function CategoryTrendChart({
  category,
  days = 14,
  height = 120,
  color,
}: CategoryTrendChartProps) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  const getCategoryTrend = useInsightsStore((state) => state.getCategoryTrend);
  const data = getCategoryTrend(category, days);

  const barColor = color || CATEGORY_COLORS[category] || '#B8AFA9';

  // Handle insufficient data
  if (data.length < 3) {
    return (
      <View style={[styles.container, { height }, isDark && styles.containerDark]}>
        <Text style={[styles.emptyText, isDark && styles.textMutedDark]}>
          Not enough data
        </Text>
      </View>
    );
  }

  const chartColors = {
    bar: barColor,
    grid: isDark ? '#3D2E25' : '#E8E0D9',
    text: isDark ? '#A89888' : '#8A7F76',
  };

  return (
    <View style={[styles.container, { height }, isDark && styles.containerDark]}>
      <CartesianChart
        data={data}
        xKey="date"
        yKeys={['completed']}
        domainPadding={{ left: 20, right: 20, top: 10, bottom: 0 }}
        axisOptions={{
          tickCount: { x: 3, y: 3 },
          formatXLabel: (value) => format(new Date(value), 'd'),
          formatYLabel: (value) => `${value}`,
          labelColor: chartColors.text,
          lineColor: chartColors.grid,
        }}
      >
        {({ points, chartBounds }) => (
          <Bar
            points={points.completed}
            chartBounds={chartBounds}
            color={chartColors.bar}
            roundedCorners={{ topLeft: 4, topRight: 4 }}
            animate={{ type: 'timing', duration: 300 }}
          />
        )}
      </CartesianChart>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 8,
  },
  containerDark: {
    backgroundColor: '#3D2E25',
  },
  emptyText: {
    color: '#8A7F76',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 30,
  },
  textMutedDark: {
    color: '#A89888',
  },
});
