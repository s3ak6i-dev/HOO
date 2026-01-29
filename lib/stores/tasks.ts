import { create } from 'zustand';
import { supabase } from '../supabase';
import { Task, TaskInsert, TaskUpdate, TaskStatus } from '../types/database.types';
import { useAuthStore } from './auth';
import { RealtimeChannel } from '@supabase/supabase-js';
import {
  scheduleTaskReminder,
  cancelTaskReminder,
  notifyPartnerCompletedTask,
  notifyTaskAssigned,
} from '../services/notifications';
import { useNotificationStore } from './notifications';

type TaskFilter = {
  status: TaskStatus | 'all';
  assignee: 'me' | 'partner' | 'all';
  view: 'all' | 'recurring'; // New: toggle between all tasks and recurring-only view
  timeframe?: 'today' | 'week' | 'month'; // Subfilter for pending tasks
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
  getTodaysTasks: () => Task[];
  getMyPendingTasks: () => Task[];
  getPartnerPendingTasks: () => Task[];
  getHomeStatus: () => 'calm' | 'busy' | 'hectic';
  subscribeToRealtime: () => void;
  unsubscribeFromRealtime: () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  isLoading: false,
  filter: {
    status: 'all',
    assignee: 'all',
    view: 'all',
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

    // Schedule reminder if task has a due date and reminders are enabled
    const notificationState = useNotificationStore.getState();
    if (
      data.due_date &&
      notificationState.hasPermission &&
      notificationState.notificationsEnabled &&
      notificationState.taskRemindersEnabled
    ) {
      await scheduleTaskReminder(data, notificationState.reminderMinutesBefore);
    }

    // Notify partner if task is assigned to them
    if (
      data.assigned_to &&
      data.assigned_to !== user.id &&
      notificationState.hasPermission &&
      notificationState.notificationsEnabled &&
      notificationState.partnerNotificationsEnabled
    ) {
      const assignerName = profile.full_name || 'Your partner';
      await notifyTaskAssigned(assignerName, data.title, data.id);
    }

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

    const result = await get().updateTask(id, updates);

    // Notify partner if task was assigned to them
    if (!result.error) {
      const task = get().tasks.find((t) => t.id === id);
      const user = useAuthStore.getState().user;
      const profile = useAuthStore.getState().profile;
      const notificationState = useNotificationStore.getState();

      if (
        task &&
        task.assigned_to !== user?.id &&
        notificationState.hasPermission &&
        notificationState.notificationsEnabled &&
        notificationState.partnerNotificationsEnabled
      ) {
        const completerName = profile?.full_name || 'Your partner';
        await notifyPartnerCompletedTask(completerName, task.title, task.id);
      }
    }

    return result;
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

  getTodaysTasks: () => {
    const { tasks } = get();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return tasks
      .filter((task) => {
        if (task.status === 'completed') return false;
        if (!task.due_date) return false;
        const dueDate = new Date(task.due_date);
        return dueDate >= today && dueDate < tomorrow;
      })
      .sort((a, b) => {
        // Sort by priority (urgent > high > medium > low)
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
  },

  getMyPendingTasks: () => {
    const { tasks } = get();
    const user = useAuthStore.getState().user;

    return tasks.filter(
      (task) => task.status === 'pending' && task.assigned_to === user?.id
    );
  },

  getPartnerPendingTasks: () => {
    const { tasks } = get();
    const user = useAuthStore.getState().user;

    return tasks.filter(
      (task) => task.status === 'pending' && task.assigned_to !== user?.id
    );
  },

  getHomeStatus: () => {
    const { tasks } = get();
    const user = useAuthStore.getState().user;

    // Get my pending tasks
    const myPendingTasks = tasks.filter(
      (task) => task.status === 'pending' && task.assigned_to === user?.id
    );

    // Count urgent/high priority tasks
    const urgentCount = myPendingTasks.filter(
      (t) => t.priority === 'urgent' || t.priority === 'high'
    ).length;

    // Count overdue tasks
    const now = new Date();
    const overdueCount = myPendingTasks.filter(
      (t) => t.due_date && new Date(t.due_date) < now
    ).length;

    const totalPending = myPendingTasks.length;

    // Determine status
    if (overdueCount > 2 || urgentCount > 3 || totalPending > 10) {
      return 'hectic';
    } else if (overdueCount > 0 || urgentCount > 1 || totalPending > 5) {
      return 'busy';
    }
    return 'calm';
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
