// components/TaskItem.tsx
// Task list item component with recurring task support

import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Task } from '@/lib/types/database.types';
import { useRecurringStore } from '@/lib/stores/recurring';
import { useThemeStore } from '@/lib/stores/theme';
import { priorityColors } from '@/constants/Colors';
import { format } from 'date-fns';

const PRIORITY_COLORS = priorityColors;

const CATEGORY_ICONS: Record<string, string> = {
  logistics: '🚗',
  sustenance: '🍽️',
  facilities: '🏠',
  finance: '💰',
  other: '📋',
};

const showAlert = (title: string, message: string, buttons?: any[]) => {
  if (Platform.OS === 'web') {
    if (buttons && buttons.length > 1) {
      const confirmed = window.confirm(`${title}\n\n${message}`);
      if (confirmed && buttons[1]?.onPress) {
        buttons[1].onPress();
      }
    } else {
      window.alert(`${title}\n\n${message}`);
    }
  } else {
    Alert.alert(title, message, buttons);
  }
};

interface TaskItemProps {
  task: Task;
  onComplete: () => void;
  onPress: () => void;
  showRecurringDays?: boolean;
}

export function TaskItem({ task, onComplete, onPress, showRecurringDays = false }: TaskItemProps) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';
  const isCompleted = task.status === 'completed';

  const { isRecurringInstance, skipInstance } = useRecurringStore();
  const isInstance = isRecurringInstance(task);

  // Get recurring instances if available (set by tasks screen)
  const recurringInstances = (task as any).recurringInstances as Task[] | undefined;

  // Format recurring days for display
  const recurringDaysText = useMemo(() => {
    if (!showRecurringDays || !recurringInstances || recurringInstances.length === 0) {
      return null;
    }

    // Filter to only show next 7 days from today
    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    // Get dates within next 7 days, up to 5 items
    const dates = recurringInstances
      .filter(instance => {
        if (!instance.due_date) return false;
        const date = new Date(instance.due_date);
        return date >= now && date <= nextWeek;
      })
      .slice(0, 5)
      .map(instance => {
        const date = new Date(instance.due_date!);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
        return format(date, 'EEE - MMM d'); // "Mon - Jan 29" with hyphen
      })
      .filter(Boolean);

    if (dates.length === 0) return null;

    const totalInWeek = recurringInstances.filter(instance => {
      if (!instance.due_date) return false;
      const date = new Date(instance.due_date);
      return date >= now && date <= nextWeek;
    }).length;

    const moreCount = totalInWeek - dates.length;
    const suffix = moreCount > 0 ? ` +${moreCount} more` : '';

    return dates.join(', ') + suffix;
  }, [showRecurringDays, recurringInstances]);

  const formatDueDate = (date: string | null) => {
    if (!date) return null;
    const d = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const handleSkip = () => {
    showAlert(
      'Skip This Occurrence',
      'This will skip this single occurrence. The task will repeat as scheduled.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Skip',
          style: 'destructive',
          onPress: async () => {
            const { error } = await skipInstance(task.id);
            if (error) {
              showAlert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  const dueText = formatDueDate(task.due_date);
  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && !isCompleted;

  return (
    <TouchableOpacity
      style={[styles.taskItem, isDark && styles.taskItemDark]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <TouchableOpacity
        style={[
          styles.checkbox,
          isCompleted && styles.checkboxCompleted,
        ]}
        onPress={onComplete}
      >
        {isCompleted && (
          <FontAwesome name="check" size={12} color="#FFFFFF" />
        )}
      </TouchableOpacity>

      <View style={styles.taskContent}>
        <View style={styles.taskHeader}>
          <Text style={styles.categoryIcon}>
            {CATEGORY_ICONS[task.category] || '📋'}
          </Text>
          <Text
            style={[
              styles.taskTitle,
              isDark && styles.textDark,
              isCompleted && styles.taskTitleCompleted,
            ]}
            numberOfLines={1}
          >
            {task.title}
          </Text>
          {isInstance && (
            <View style={styles.recurringBadge}>
              <FontAwesome name="repeat" size={10} color="#6B46C1" />
            </View>
          )}
        </View>

        <View style={styles.taskMeta}>
          <View
            style={[
              styles.priorityBadge,
              { backgroundColor: PRIORITY_COLORS[task.priority] + '20' },
            ]}
          >
            <View
              style={[
                styles.priorityDot,
                { backgroundColor: PRIORITY_COLORS[task.priority] },
              ]}
            />
            <Text
              style={[
                styles.priorityText,
                { color: PRIORITY_COLORS[task.priority] },
              ]}
            >
              {task.priority}
            </Text>
          </View>

          {dueText && (
            <Text
              style={[
                styles.dueDate,
                isOverdue && styles.dueDateOverdue,
              ]}
            >
              {dueText}
            </Text>
          )}

          {isInstance && !isCompleted && (
            <TouchableOpacity
              style={styles.skipButton}
              onPress={handleSkip}
            >
              <FontAwesome name="forward" size={12} color="#F56565" />
            </TouchableOpacity>
          )}
        </View>

        {recurringDaysText && (
          <View style={styles.recurringDaysContainer}>
            <FontAwesome name="repeat" size={10} color="#6B46C1" style={styles.recurringIcon} />
            <Text style={[styles.recurringDaysText, isDark && styles.recurringDaysTextDark]} numberOfLines={1}>
              {recurringDaysText}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  taskItemDark: {
    backgroundColor: '#3D2E25',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#B8AFA9',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#8B9A46',
    borderColor: '#8B9A46',
  },
  taskContent: {
    flex: 1,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    position: 'relative',
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#3D3229',
    flex: 1,
  },
  textDark: {
    color: '#FDF8F5',
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#8A7F76',
  },
  recurringBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#6B46C120',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  dueDate: {
    fontSize: 12,
    color: '#8A7F76',
  },
  dueDateOverdue: {
    color: '#a84a2d',
    fontWeight: '600',
  },
  skipButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FED7D7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recurringDaysContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#F5EEEB',
  },
  recurringIcon: {
    marginRight: 6,
  },
  recurringDaysText: {
    fontSize: 12,
    color: '#6B46C1',
    fontWeight: '500',
    flex: 1,
  },
  recurringDaysTextDark: {
    color: '#9F7AEA',
  },
});
