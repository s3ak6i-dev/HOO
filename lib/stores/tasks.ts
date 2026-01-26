import { create } from 'zustand';
import { supabase } from '../supabase';
import { Task, TaskInsert, TaskUpdate, TaskStatus } from '../types/database.types';
import { useAuthStore } from './auth';
import { RealtimeChannel } from '@supabase/supabase-js';

type TaskFilter = {
  status: TaskStatus | 'all';
  assignee: 'me' | 'partner' | 'all';
};

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  filter: TaskFilter;
  realtimeChannel: RealtimeChannel | null;

  // Actions
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<TaskInsert, 'household_id' | 'created_by'>) => Promise<{ error: Error | null }>;
  updateTask: (id: string, updates: TaskUpdate) => Promise<{ error: Error | null }>;
  deleteTask: (id: string) => Promise<{ error: Error | null }>;
  completeTask: (id: string) => Promise<{ error: Error | null }>;
  uncompleteTask: (id: string) => Promise<{ error: Error | null }>;
  setFilter: (filter: Partial<TaskFilter>) => void;
  getFilteredTasks: () => Task[];
  subscribeToRealtime: () => void;
  unsubscribeFromRealtime: () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  isLoading: false,
  filter: {
    status: 'all',
    assignee: 'all',
  },
  realtimeChannel: null,

  fetchTasks: async () => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.household_id) {
      set({ tasks: [] });
      return;
    }

    set({ isLoading: true });

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('household_id', profile.household_id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching tasks:', error);
      set({ isLoading: false });
      return;
    }

    set({ tasks: data || [], isLoading: false });
  },

  createTask: async (taskData) => {
    const user = useAuthStore.getState().user;
    const profile = useAuthStore.getState().profile;

    if (!user || !profile?.household_id) {
      return { error: new Error('Not authenticated or no household') };
    }

    const newTask: TaskInsert = {
      ...taskData,
      household_id: profile.household_id,
      created_by: user.id,
      assigned_to: taskData.assigned_to || user.id, // Default assign to self
    };

    const { data, error } = await supabase
      .from('tasks')
      .insert(newTask)
      .select()
      .single();

    if (error) {
      return { error: error as Error };
    }

    // Add to local state
    set((state) => ({
      tasks: [data, ...state.tasks],
    }));

    return { error: null };
  },

  updateTask: async (id, updates) => {
    const { error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id);

    if (error) {
      return { error: error as Error };
    }

    // Update local state
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    }));

    return { error: null };
  },

  deleteTask: async (id) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      return { error: error as Error };
    }

    // Remove from local state
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));

    return { error: null };
  },

  completeTask: async (id) => {
    const updates: TaskUpdate = {
      status: 'completed',
      completed_at: new Date().toISOString(),
    };

    return get().updateTask(id, updates);
  },

  uncompleteTask: async (id) => {
    const updates: TaskUpdate = {
      status: 'pending',
      completed_at: null,
    };

    return get().updateTask(id, updates);
  },

  setFilter: (newFilter) => {
    set((state) => ({
      filter: { ...state.filter, ...newFilter },
    }));
  },

  getFilteredTasks: () => {
    const { tasks, filter } = get();
    const user = useAuthStore.getState().user;

    return tasks.filter((task) => {
      // Status filter
      if (filter.status !== 'all' && task.status !== filter.status) {
        return false;
      }

      // Assignee filter
      if (filter.assignee === 'me' && task.assigned_to !== user?.id) {
        return false;
      }
      if (filter.assignee === 'partner' && task.assigned_to === user?.id) {
        return false;
      }

      return true;
    });
  },

  subscribeToRealtime: () => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.household_id) return;

    // Unsubscribe from existing channel if any
    get().unsubscribeFromRealtime();

    console.log('Subscribing to realtime tasks for household:', profile.household_id);

    const channel = supabase
      .channel(`tasks:${profile.household_id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'tasks',
          filter: `household_id=eq.${profile.household_id}`,
        },
        (payload) => {
          console.log('Realtime INSERT:', payload);
          const newTask = payload.new as Task;
          // Only add if not already in state (avoid duplicates from own inserts)
          set((state) => {
            if (state.tasks.some((t) => t.id === newTask.id)) {
              return state;
            }
            return { tasks: [newTask, ...state.tasks] };
          });
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'tasks',
          filter: `household_id=eq.${profile.household_id}`,
        },
        (payload) => {
          console.log('Realtime UPDATE:', payload);
          const updatedTask = payload.new as Task;
          set((state) => ({
            tasks: state.tasks.map((task) =>
              task.id === updatedTask.id ? updatedTask : task
            ),
          }));
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'tasks',
          filter: `household_id=eq.${profile.household_id}`,
        },
        (payload) => {
          console.log('Realtime DELETE:', payload);
          const deletedTask = payload.old as { id: string };
          set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== deletedTask.id),
          }));
        }
      )
      .subscribe((status) => {
        console.log('Realtime subscription status:', status);
      });

    set({ realtimeChannel: channel });
  },

  unsubscribeFromRealtime: () => {
    const { realtimeChannel } = get();
    if (realtimeChannel) {
      console.log('Unsubscribing from realtime tasks');
      supabase.removeChannel(realtimeChannel);
      set({ realtimeChannel: null });
    }
  },
}));
