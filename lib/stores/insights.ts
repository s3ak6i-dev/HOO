// Insights Store - Fetches pre-computed analytics snapshots from Supabase
// Phase 9: Insights & Analytics Dashboard
//
// This store is complementary to analytics.ts:
// - analytics.ts: Real-time client-side computation from tasks in memory
// - insights.ts: Pre-computed daily snapshots from database for trend visualization

import { create } from 'zustand';
import { supabase } from '../supabase';
import {
  AnalyticsSnapshot,
  AnalyticsMetrics,
  AIInsights,
} from '../types/database.types';
import { useAuthStore } from './auth';

interface InsightsState {
  // Data
  snapshots: AnalyticsSnapshot[];
  isLoading: boolean;
  error: string | null;
  lastFetched: Date | null;

  // Actions
  fetchSnapshots: (daysBack?: number) => Promise<void>;
  refreshAnalytics: () => Promise<void>;
  clearError: () => void;

  // Selectors
  getLatestSnapshot: () => AnalyticsSnapshot | null;
  getLatestInsights: () => AIInsights | null;
  getTrendData: (
    metric: keyof AnalyticsMetrics,
    days?: number
  ) => Array<{ date: number; value: number }>;
  getBalanceTrend: (days?: number) => Array<{ date: number; balance: number }>;
  getCategoryTrend: (
    category: string,
    days?: number
  ) => Array<{ date: number; completed: number }>;
  hasEnoughData: () => boolean;
}

export const useInsightsStore = create<InsightsState>()((set, get) => ({
  snapshots: [],
  isLoading: false,
  error: null,
  lastFetched: null,

  fetchSnapshots: async (daysBack = 30) => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.household_id) {
      set({ error: 'No household found', isLoading: false });
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - daysBack);

      // Note: analytics_snapshots table not in generated types yet
      // Using explicit type assertion until types are regenerated
      const { data, error } = await supabase
        .from('analytics_snapshots' as any)
        .select('*')
        .eq('household_id', profile.household_id)
        .eq('snapshot_type', 'daily')
        .gte('snapshot_date', startDate.toISOString().split('T')[0])
        .order('snapshot_date', { ascending: false });

      if (error) throw error;

      // Define raw row type for JSONB parsing
      interface RawSnapshotRow {
        id: string;
        household_id: string;
        snapshot_date: string;
        snapshot_type: string;
        metrics: unknown;
        category_breakdown: unknown;
        trends: unknown;
        ai_insights: unknown;
        created_at: string;
      }

      // Parse JSONB columns properly
      const parsedSnapshots: AnalyticsSnapshot[] = ((data as RawSnapshotRow[]) || []).map((row) => ({
        id: row.id,
        household_id: row.household_id,
        snapshot_date: row.snapshot_date,
        snapshot_type: row.snapshot_type as 'daily' | 'weekly' | 'monthly',
        metrics: row.metrics as AnalyticsMetrics,
        category_breakdown: (row.category_breakdown || {}) as AnalyticsSnapshot['category_breakdown'],
        trends: (row.trends || { velocity_change: 0, balance_shift: 0, week_over_week: 0 }) as AnalyticsSnapshot['trends'],
        ai_insights: (row.ai_insights || {
          patterns: [],
          recommendations: [],
          burnout_risk: 0,
          overall_health: 'good',
        }) as AIInsights,
        created_at: row.created_at,
      }));

      set({
        snapshots: parsedSnapshots,
        isLoading: false,
        lastFetched: new Date(),
      });
    } catch (error: any) {
      console.error('Error fetching analytics snapshots:', error);
      set({
        error: error.message || 'Failed to fetch analytics',
        isLoading: false,
      });
    }
  },

  refreshAnalytics: async () => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.household_id) return;

    set({ isLoading: true, error: null });

    try {
      // Trigger Edge Function to regenerate snapshot
      const { error } = await supabase.functions.invoke(
        'generate-analytics-snapshot',
        {
          body: {
            household_id: profile.household_id,
            force_refresh: true,
          },
        }
      );

      if (error) throw error;

      // Refetch snapshots after generation
      await get().fetchSnapshots();
    } catch (error: any) {
      console.error('Error refreshing analytics:', error);
      set({
        error: error.message || 'Failed to refresh analytics',
        isLoading: false,
      });
    }
  },

  clearError: () => {
    set({ error: null });
  },

  getLatestSnapshot: () => {
    const { snapshots } = get();
    return snapshots.length > 0 ? snapshots[0] : null;
  },

  getLatestInsights: () => {
    const latest = get().getLatestSnapshot();
    return latest?.ai_insights || null;
  },

  getTrendData: (metric, days = 30) => {
    const { snapshots } = get();
    return snapshots
      .slice(0, days)
      .reverse()
      .map((snap) => ({
        date: new Date(snap.snapshot_date).getTime(),
        value: (snap.metrics[metric] as number) || 0,
      }));
  },

  getBalanceTrend: (days = 30) => {
    const { snapshots } = get();
    return snapshots
      .slice(0, days)
      .reverse()
      .map((snap) => ({
        date: new Date(snap.snapshot_date).getTime(),
        balance: snap.metrics.balance_percentage || 50,
      }));
  },

  getCategoryTrend: (category, days = 30) => {
    const { snapshots } = get();
    return snapshots
      .slice(0, days)
      .reverse()
      .map((snap) => ({
        date: new Date(snap.snapshot_date).getTime(),
        completed: snap.category_breakdown?.[category]?.completed || 0,
      }));
  },

  hasEnoughData: () => {
    const { snapshots } = get();
    return snapshots.length >= 7; // Need at least 7 days for meaningful trends
  },
}));
