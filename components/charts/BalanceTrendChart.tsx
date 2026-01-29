// BalanceTrendChart - Shows household balance percentage over time
// Phase 9: Insights & Analytics Dashboard
//
// Uses Victory Native XL for 60fps chart performance on mobile
// Touch interaction reveals specific day values via tooltip

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CartesianChart, Line, useChartPressState } from 'victory-native';
import { Circle } from '@shopify/react-native-skia';
import { format } from 'date-fns';
import { useThemeStore } from '@/lib/stores/theme';
import { useInsightsStore } from '@/lib/stores/insights';
import { brand } from '@/constants/Colors';

interface BalanceTrendChartProps {
  days?: number;
  height?: number;
}

export function BalanceTrendChart({ days = 30, height = 200 }: BalanceTrendChartProps) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  const getBalanceTrend = useInsightsStore((state) => state.getBalanceTrend);
  const hasEnoughData = useInsightsStore((state) => state.hasEnoughData);

  const data = getBalanceTrend(days);
  const { state, isActive } = useChartPressState({ x: 0, y: { balance: 0 } });

  // Handle insufficient data
  if (!hasEnoughData() || data.length < 2) {
    return (
      <View style={[styles.container, { height }, isDark && styles.containerDark]}>
        <Text style={[styles.emptyText, isDark && styles.textMutedDark]}>
          Need at least 7 days of data to show trends
        </Text>
      </View>
    );
  }

  const chartColors = {
    line: brand.primary,
    idealLine: isDark ? '#5A483D' : '#B8AFA9',
    grid: isDark ? '#3D2E25' : '#E8E0D9',
    text: isDark ? '#A89888' : '#8A7F76',
  };

  return (
    <View style={[styles.container, { height }, isDark && styles.containerDark]}>
      <Text style={[styles.title, isDark && styles.textDark]}>Balance Trend</Text>

      <CartesianChart
        data={data}
        xKey="date"
        yKeys={['balance']}
        domainPadding={{ left: 10, right: 10, top: 20, bottom: 10 }}
        axisOptions={{
          tickCount: { x: 4, y: 5 },
          formatXLabel: (value) => format(new Date(value), 'MMM d'),
          formatYLabel: (value) => `${value}%`,
          labelColor: chartColors.text,
          lineColor: chartColors.grid,
        }}
        chartPressState={state}
      >
        {({ points }) => (
          <>
            {/* Actual balance line */}
            <Line
              points={points.balance}
              color={chartColors.line}
              strokeWidth={2}
              animate={{ type: 'timing', duration: 500 }}
            />

            {/* Active point indicator */}
            {isActive && (
              <Circle
                cx={state.x.position.value}
                cy={state.y.balance.position.value}
                r={6}
                color={brand.primary}
              />
            )}
          </>
        )}
      </CartesianChart>

      {/* Tooltip */}
      {isActive && (
        <View style={[styles.tooltip, isDark && styles.tooltipDark]}>
          <Text style={[styles.tooltipText, isDark && styles.textDark]}>
            {format(new Date(state.x.value.value), 'MMM d, yyyy')}
          </Text>
          <Text style={[styles.tooltipValue, { color: brand.primary }]}>
            {state.y.balance.value.value.toFixed(0)}% you
          </Text>
        </View>
      )}

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: brand.primary }]} />
          <Text style={[styles.legendText, isDark && styles.textMutedDark]}>Your share</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendLine, { backgroundColor: chartColors.idealLine }]} />
          <Text style={[styles.legendText, isDark && styles.textMutedDark]}>Ideal (50%)</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  containerDark: {
    backgroundColor: '#3D2E25',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 12,
  },
  textDark: {
    color: '#FDF8F5',
  },
  textMutedDark: {
    color: '#A89888',
  },
  emptyText: {
    color: '#8A7F76',
    textAlign: 'center',
    marginTop: 40,
  },
  tooltip: {
    position: 'absolute',
    top: 50,
    right: 16,
    backgroundColor: '#F5EEEB',
    padding: 8,
    borderRadius: 8,
  },
  tooltipDark: {
    backgroundColor: '#3D2E25',
  },
  tooltipText: {
    fontSize: 12,
    color: '#3D3229',
  },
  tooltipValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendLine: {
    width: 16,
    height: 2,
  },
  legendText: {
    fontSize: 12,
    color: '#8A7F76',
  },
});
