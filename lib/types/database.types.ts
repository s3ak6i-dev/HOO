// Database types for Supabase tables
// Note: Regenerate with `npx supabase gen types typescript` after schema changes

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

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          household_id: string | null;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          household_id?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          household_id?: string | null;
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
        };
      };
    };
    Views: {};
    Functions: {};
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

export type ProfileInsert = InsertTables<'profiles'>;
export type HouseholdInsert = InsertTables<'households'>;
export type TaskInsert = InsertTables<'tasks'>;

export type ProfileUpdate = UpdateTables<'profiles'>;
export type HouseholdUpdate = UpdateTables<'households'>;
export type TaskUpdate = UpdateTables<'tasks'>;
