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
