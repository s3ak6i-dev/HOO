// Database types for Supabase tables
// Note: Regenerate with `npx supabase gen types typescript` after schema changes

import { RecurringPattern, ExceptionReason } from './recurring.types';

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// Task enums
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskCategory = 'logistics' | 'sustenance' | 'facilities' | 'finance' | 'other';
export type TaskStatus = 'pending' | 'completed';

// Invitation enums
export type InvitationStatus = 'pending' | 'accepted' | 'expired' | 'cancelled';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          household_id: string | null;
          partner_id: string | null;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          household_id?: string | null;
          partner_id?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          household_id?: string | null;
          partner_id?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      households: {
        Row: {
          id: string;
          name: string;
          owner_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          owner_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          owner_id?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      tasks: {
        Row: {
          id: string;
          household_id: string;
          created_by: string | null;
          assigned_to: string | null;
          title: string;
          description: string | null;
          due_date: string | null;
          priority: TaskPriority;
          category: TaskCategory;
          status: TaskStatus;
          completed_at: string | null;
          created_at: string;
          updated_at: string;
          is_recurring: boolean;
          recurring_pattern: RecurringPattern | null;
          parent_task_id: string | null;
          archived_at: string | null;
        };
        Insert: {
          id?: string;
          household_id: string;
          created_by?: string | null;
          assigned_to?: string | null;
          title: string;
          description?: string | null;
          due_date?: string | null;
          priority?: TaskPriority;
          category?: TaskCategory;
          status?: TaskStatus;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
          is_recurring?: boolean;
          recurring_pattern?: RecurringPattern | null;
          parent_task_id?: string | null;
          archived_at?: string | null;
        };
        Update: {
          id?: string;
          household_id?: string;
          created_by?: string | null;
          assigned_to?: string | null;
          title?: string;
          description?: string | null;
          due_date?: string | null;
          priority?: TaskPriority;
          category?: TaskCategory;
          status?: TaskStatus;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
          is_recurring?: boolean;
          recurring_pattern?: RecurringPattern | null;
          parent_task_id?: string | null;
          archived_at?: string | null;
        };
      };
      household_invitations: {
        Row: {
          id: string;
          household_id: string;
          invited_by: string;
          invite_code: string;
          invited_email: string | null;
          invited_phone: string | null;
          status: InvitationStatus;
          accepted_by: string | null;
          accepted_at: string | null;
          expires_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          household_id: string;
          invited_by: string;
          invite_code: string;
          invited_email?: string | null;
          invited_phone?: string | null;
          status?: InvitationStatus;
          accepted_by?: string | null;
          accepted_at?: string | null;
          expires_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          household_id?: string;
          invited_by?: string;
          invite_code?: string;
          invited_email?: string | null;
          invited_phone?: string | null;
          status?: InvitationStatus;
          accepted_by?: string | null;
          accepted_at?: string | null;
          expires_at?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      recurring_exceptions: {
        Row: {
          id: string;
          parent_task_id: string;
          exception_date: string;
          reason: ExceptionReason;
          created_at: string;
        };
        Insert: {
          id?: string;
          parent_task_id: string;
          exception_date: string;
          reason: ExceptionReason;
          created_at?: string;
        };
        Update: {
          id?: string;
          parent_task_id?: string;
          exception_date?: string;
          reason?: ExceptionReason;
          created_at?: string;
        };
      };
    };
    Views: {};
    Functions: {
      accept_invitation: {
        Args: { p_invite_code: string };
        Returns: { success: boolean; error?: string; household_id?: string };
      };
      generate_invite_code: {
        Args: Record<string, never>;
        Returns: string;
      };
    };
    Enums: {};
  };
}

// Convenience types for table rows
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

export type InsertTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];

export type UpdateTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];

// Specific table types for easier imports
export type Profile = Tables<'profiles'>;
export type Household = Tables<'households'>;
export type Task = Tables<'tasks'>;
export type HouseholdInvitation = Tables<'household_invitations'>;
export type RecurringExceptionRow = Tables<'recurring_exceptions'>;

export type ProfileInsert = InsertTables<'profiles'>;
export type HouseholdInsert = InsertTables<'households'>;
export type TaskInsert = InsertTables<'tasks'>;
export type HouseholdInvitationInsert = InsertTables<'household_invitations'>;
export type RecurringExceptionInsert = InsertTables<'recurring_exceptions'>;

export type ProfileUpdate = UpdateTables<'profiles'>;
export type HouseholdUpdate = UpdateTables<'households'>;
export type TaskUpdate = UpdateTables<'tasks'>;
export type HouseholdInvitationUpdate = UpdateTables<'household_invitations'>;
export type RecurringExceptionUpdate = UpdateTables<'recurring_exceptions'>;

// ============================================
// ANALYTICS SNAPSHOT TYPES
// Phase 9: Insights & Analytics Dashboard
// ============================================

/**
 * Aggregated task completion metrics for a household
 */
export interface AnalyticsMetrics {
  total_completed: number;
  my_completed: number;
  partner_completed: number;
  total_created: number;
  completion_velocity: number; // tasks/day trend
  balance_percentage: number; // 0-100, 50 = perfect balance
  streak_days: number;
  avg_completion_time_hours: number | null;
}

/**
 * Per-category breakdown item
 */
export interface CategoryBreakdownItem {
  completed: number;
  avg_time_hours: number;
  my_share: number; // 0-1 percentage
  partner_share: number; // 0-1 percentage
}

/**
 * Category breakdown by category name
 */
export type CategoryBreakdown = Record<string, CategoryBreakdownItem>;

/**
 * AI-detected pattern in household task data
 */
export interface AIPattern {
  type: 'imbalance_trend' | 'category_specialization' | 'velocity_change' | 'workload_spike' | 'completion_pattern';
  severity: 'low' | 'medium' | 'high';
  description: string;
  confidence: number; // 0-1
}

/**
 * AI-generated recommendation for household improvement
 */
export interface AIRecommendation {
  action: string;
  reason: string;
  impact: 'low' | 'medium' | 'high';
  ease: 'easy' | 'medium' | 'hard';
}

/**
 * AI-generated insights for household analytics
 */
export interface AIInsights {
  patterns: AIPattern[];
  recommendations: AIRecommendation[];
  burnout_risk: number; // 0-1, higher = more risk
  overall_health: 'excellent' | 'good' | 'fair' | 'needs_attention';
}

/**
 * Trend data for analytics snapshot
 */
export interface AnalyticsTrends {
  velocity_change: number;
  balance_shift: number;
  week_over_week: number;
}

/**
 * Pre-computed analytics snapshot for a household
 */
export interface AnalyticsSnapshot {
  id: string;
  household_id: string;
  snapshot_date: string; // ISO date (YYYY-MM-DD)
  snapshot_type: 'daily' | 'weekly' | 'monthly';
  metrics: AnalyticsMetrics;
  category_breakdown: CategoryBreakdown;
  trends: AnalyticsTrends;
  ai_insights: AIInsights;
  created_at: string;
}
