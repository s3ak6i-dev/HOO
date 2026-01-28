// lib/stores/recurring.ts
// Zustand store for recurring task operations

import { create } from 'zustand';
import { supabase } from '../supabase';
import { Task, TaskInsert } from '../types/database.types';
import {
  RecurringPattern,
  RecurrenceInput,
  RecurringException,
  RecurringExceptionInsert,
  RecurringEditMode,
} from '../types/recurring.types';
import { useAuthStore } from './auth';
import { useTaskStore } from './tasks';
import {
  createRecurringPattern,
  generateOccurrences,
  getUserTimezone,
} from '../utils/rrule';
import { addDays, startOfDay } from 'date-fns';

interface RecurringState {
  // State
  exceptions: Map<string, RecurringException[]>; // parent_task_id -> exceptions[]
  isLoading: boolean;

  // Template operations
  createRecurringTask: (
    task: Omit<TaskInsert, 'household_id' | 'created_by' | 'is_recurring' | 'recurring_pattern'>,
    recurrence: RecurrenceInput
  ) => Promise<{ error: Error | null; task?: Task }>;

  // Instance operations
  skipInstance: (taskId: string) => Promise<{ error: Error | null }>;
  editInstance: (
    taskId: string,
    updates: Partial<Task>,
    mode: RecurringEditMode
  ) => Promise<{ error: Error | null }>;
  deleteRecurringSeries: (parentTaskId: string) => Promise<{ error: Error | null }>;

  // Instance generation
  generateInstancesForTemplate: (templateId: string) => Promise<{ error: Error | null; created: number }>;
  generateAllPendingInstances: () => Promise<{ error: Error | null; created: number }>;

  // Exception management
  fetchExceptions: (parentTaskId: string) => Promise<void>;
  getExceptionsForTemplate: (parentTaskId: string) => RecurringException[];

  // Helper to check if task is recurring instance
  isRecurringInstance: (task: Task) => boolean;
  isRecurringTemplate: (task: Task) => boolean;
  getTemplateForInstance: (task: Task) => Promise<Task | null>;
}

export const useRecurringStore = create<RecurringState>((set, get) => ({
  exceptions: new Map(),
  isLoading: false,

  createRecurringTask: async (taskData, recurrence) => {
    const user = useAuthStore.getState().user;
    const profile = useAuthStore.getState().profile;

    if (!user || !profile?.household_id) {
      return { error: new Error('Not authenticated or no household') };
    }

    set({ isLoading: true });

    try {
      // Create the recurring pattern
      const pattern = createRecurringPattern(recurrence, getUserTimezone());

      // Create the template task
      const templateTask: TaskInsert = {
        ...taskData,
        household_id: profile.household_id,
        created_by: user.id,
        assigned_to: taskData.assigned_to || user.id,
        is_recurring: true,
        recurring_pattern: pattern as any,
        due_date: recurrence.startDate.toISOString(),
      };

      const { data: template, error: templateError } = await supabase
        .from('tasks')
        .insert(templateTask)
        .select()
        .single();

      if (templateError) {
        set({ isLoading: false });
        return { error: templateError as Error };
      }

      // Generate initial instances
      const { created } = await get().generateInstancesForTemplate(template.id);
      console.log(`Created recurring template with ${created} initial instances`);

      // Refresh task list
      await useTaskStore.getState().fetchTasks();

      set({ isLoading: false });
      return { error: null, task: template };
    } catch (error) {
      set({ isLoading: false });
      return { error: error as Error };
    }
  },

  skipInstance: async (taskId) => {
    set({ isLoading: true });

    try {
      // Get the task to find its parent and due date
      const { data: task, error: fetchError } = await supabase
        .from('tasks')
        .select('*')
        .eq('id', taskId)
        .single();

      if (fetchError || !task) {
        set({ isLoading: false });
        return { error: fetchError || new Error('Task not found') };
      }

      if (!task.parent_task_id || !task.due_date) {
        set({ isLoading: false });
        return { error: new Error('Task is not a recurring instance') };
      }

      // Add exception record
      const exception: RecurringExceptionInsert = {
        parent_task_id: task.parent_task_id,
        exception_date: task.due_date,
        reason: 'skipped',
      };

      const { error: exceptionError } = await supabase
        .from('recurring_exceptions')
        .insert(exception);

      if (exceptionError) {
        set({ isLoading: false });
        return { error: exceptionError as Error };
      }

      // Delete the instance
      const { error: deleteError } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (deleteError) {
        set({ isLoading: false });
        return { error: deleteError as Error };
      }

      // Update local exceptions cache
      await get().fetchExceptions(task.parent_task_id);

      // Refresh task list
      await useTaskStore.getState().fetchTasks();

      set({ isLoading: false });
      return { error: null };
    } catch (error) {
      set({ isLoading: false });
      return { error: error as Error };
    }
  },

  editInstance: async (taskId, updates, mode) => {
    set({ isLoading: true });

    try {
      const { data: task, error: fetchError } = await supabase
        .from('tasks')
        .select('*')
        .eq('id', taskId)
        .single();

      if (fetchError || !task) {
        set({ isLoading: false });
        return { error: fetchError || new Error('Task not found') };
      }

      if (mode === 'this') {
        // Edit this instance only
        // If this is an instance, just update it
        // If it's a template, this shouldn't be called with 'this' mode

        if (task.parent_task_id) {
          // It's an instance - mark as modified exception and update
          const exception: RecurringExceptionInsert = {
            parent_task_id: task.parent_task_id,
            exception_date: task.due_date!,
            reason: 'modified',
          };

          await supabase
            .from('recurring_exceptions')
            .upsert(exception, { onConflict: 'parent_task_id,exception_date' });
        }

        const { error: updateError } = await supabase
          .from('tasks')
          .update(updates)
          .eq('id', taskId);

        if (updateError) {
          set({ isLoading: false });
          return { error: updateError as Error };
        }
      } else if (mode === 'future') {
        // Edit this and all future instances
        const parentId = task.parent_task_id || task.id;

        // Update the template
        const { error: templateError } = await supabase
          .from('tasks')
          .update(updates)
          .eq('id', parentId);

        if (templateError) {
          set({ isLoading: false });
          return { error: templateError as Error };
        }

        // Delete future pending instances (they'll be regenerated)
        const { error: deleteError } = await supabase
          .from('tasks')
          .delete()
          .eq('parent_task_id', parentId)
          .eq('status', 'pending')
          .gte('due_date', task.due_date || new Date().toISOString());

        if (deleteError) {
          console.error('Error deleting future instances:', deleteError);
        }

        // Regenerate instances
        await get().generateInstancesForTemplate(parentId);
      } else if (mode === 'all') {
        // Edit template and all pending instances
        const parentId = task.parent_task_id || task.id;

        // Update the template
        await supabase
          .from('tasks')
          .update(updates)
          .eq('id', parentId);

        // Update all pending instances
        await supabase
          .from('tasks')
          .update(updates)
          .eq('parent_task_id', parentId)
          .eq('status', 'pending');
      }

      // Refresh task list
      await useTaskStore.getState().fetchTasks();

      set({ isLoading: false });
      return { error: null };
    } catch (error) {
      set({ isLoading: false });
      return { error: error as Error };
    }
  },

  deleteRecurringSeries: async (parentTaskId) => {
    set({ isLoading: true });

    try {
      // Delete all instances first (cascade should handle this, but be explicit)
      await supabase
        .from('tasks')
        .delete()
        .eq('parent_task_id', parentTaskId);

      // Delete the template
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', parentTaskId);

      if (error) {
        set({ isLoading: false });
        return { error: error as Error };
      }

      // Refresh task list
      await useTaskStore.getState().fetchTasks();

      set({ isLoading: false });
      return { error: null };
    } catch (error) {
      set({ isLoading: false });
      return { error: error as Error };
    }
  },

  generateInstancesForTemplate: async (templateId) => {
    try {
      // Fetch the template
      const { data: template, error: fetchError } = await supabase
        .from('tasks')
        .select('*')
        .eq('id', templateId)
        .single();

      if (fetchError || !template || !template.recurring_pattern) {
        return { error: fetchError || new Error('Template not found'), created: 0 };
      }

      const pattern = template.recurring_pattern as RecurringPattern;
      console.log('[generateInstancesForTemplate] Pattern:', JSON.stringify(pattern, null, 2));

      // Fetch existing instances
      const { data: existingInstances } = await supabase
        .from('tasks')
        .select('due_date')
        .eq('parent_task_id', templateId);

      // Fetch exceptions
      const { data: exceptions } = await supabase
        .from('recurring_exceptions')
        .select('exception_date')
        .eq('parent_task_id', templateId);

      const existingDates = new Set(
        (existingInstances || []).map(t => t.due_date)
      );
      const exceptionDates = new Set(
        (exceptions || []).map(e => e.exception_date)
      );

      // Generate occurrences for the next N days
      // Use current time as the start to avoid generating past instances
      const now = new Date();
      const endDate = addDays(now, pattern.generate_ahead_days || 7);
      console.log('[generateInstancesForTemplate] Range:', now.toISOString(), 'to', endDate.toISOString());

      const occurrences = generateOccurrences(pattern, now, endDate);
      console.log('[generateInstancesForTemplate] Generated occurrences:', occurrences.length, occurrences.map(d => d.toISOString()));

      // Filter out existing and excepted dates
      const newOccurrences = occurrences.filter(date => {
        const dateStr = date.toISOString();
        return !existingDates.has(dateStr) && !exceptionDates.has(dateStr);
      });
      console.log('[generateInstancesForTemplate] New occurrences after filtering:', newOccurrences.length);

      if (newOccurrences.length === 0) {
        return { error: null, created: 0 };
      }

      // Create instance tasks
      const instances = newOccurrences.map(date => ({
        title: template.title,
        description: template.description,
        household_id: template.household_id,
        created_by: template.created_by,
        assigned_to: template.assigned_to,
        priority: template.priority,
        category: template.category,
        status: 'pending' as const,
        due_date: date.toISOString(),
        parent_task_id: templateId,
        is_recurring: false,
        recurring_pattern: null,
      }));

      const { error: insertError } = await supabase
        .from('tasks')
        .insert(instances);

      if (insertError) {
        console.error('[generateInstancesForTemplate] Insert error:', insertError);
        return { error: insertError as Error, created: 0 };
      }

      console.log('[generateInstancesForTemplate] Successfully created', instances.length, 'instances');
      return { error: null, created: instances.length };
    } catch (error) {
      console.error('[generateInstancesForTemplate] Caught error:', error);
      return { error: error as Error, created: 0 };
    }
  },

  generateAllPendingInstances: async () => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.household_id) {
      return { error: new Error('No household'), created: 0 };
    }

    set({ isLoading: true });

    try {
      // Fetch all active recurring templates for this household
      const { data: templates, error: fetchError } = await supabase
        .from('tasks')
        .select('id')
        .eq('household_id', profile.household_id)
        .eq('is_recurring', true)
        .is('parent_task_id', null)
        .eq('status', 'pending');

      if (fetchError) {
        set({ isLoading: false });
        return { error: fetchError as Error, created: 0 };
      }

      let totalCreated = 0;

      for (const template of templates || []) {
        const { created } = await get().generateInstancesForTemplate(template.id);
        totalCreated += created;
      }

      // Refresh task list
      await useTaskStore.getState().fetchTasks();

      set({ isLoading: false });
      return { error: null, created: totalCreated };
    } catch (error) {
      set({ isLoading: false });
      return { error: error as Error, created: 0 };
    }
  },

  fetchExceptions: async (parentTaskId) => {
    const { data, error } = await supabase
      .from('recurring_exceptions')
      .select('*')
      .eq('parent_task_id', parentTaskId)
      .order('exception_date', { ascending: true });

    if (!error && data) {
      set(state => {
        const newExceptions = new Map(state.exceptions);
        newExceptions.set(parentTaskId, data);
        return { exceptions: newExceptions };
      });
    }
  },

  getExceptionsForTemplate: (parentTaskId) => {
    return get().exceptions.get(parentTaskId) || [];
  },

  isRecurringInstance: (task) => {
    return task.parent_task_id !== null && !task.is_recurring;
  },

  isRecurringTemplate: (task) => {
    return task.is_recurring === true && task.parent_task_id === null;
  },

  getTemplateForInstance: async (task) => {
    if (!task.parent_task_id) return null;

    const { data } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', task.parent_task_id)
      .single();

    return data;
  },
}));
