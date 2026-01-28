import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  useColorScheme,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTaskStore } from '@/lib/stores/tasks';
import { TaskPriority, TaskCategory, Task } from '@/lib/types/database.types';
import { useRecurringStore } from '@/lib/stores/recurring';
import { RecurringPattern, getRecurrenceDescription, RecurringEditMode } from '@/lib/types/recurring.types';
import { RecurringEditModal } from '@/components/RecurringEditModal';

const PRIORITIES: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: '#48BB78' },
  { value: 'medium', label: 'Medium', color: '#ECC94B' },
  { value: 'high', label: 'High', color: '#ED8936' },
  { value: 'urgent', label: 'Urgent', color: '#F56565' },
];

const CATEGORIES: { value: TaskCategory; label: string; icon: string }[] = [
  { value: 'logistics', label: 'Logistics', icon: '🚗' },
  { value: 'sustenance', label: 'Sustenance', icon: '🍽️' },
  { value: 'facilities', label: 'Facilities', icon: '🏠' },
  { value: 'finance', label: 'Finance', icon: '💰' },
  { value: 'other', label: 'Other', icon: '📋' },
];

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

export default function TaskDetailScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const tasks = useTaskStore((state) => state.tasks);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const completeTask = useTaskStore((state) => state.completeTask);
  const uncompleteTask = useTaskStore((state) => state.uncompleteTask);

  const { isRecurringInstance, isRecurringTemplate, editInstance, skipInstance } = useRecurringStore();

  const task = tasks.find((t) => t.id === id);

  // Detect if this is a recurring task
  const isInstance = task && isRecurringInstance(task);
  const isTemplate = task && isRecurringTemplate(task);
  const isRecurring = isInstance || isTemplate;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState<TaskCategory>('other');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showEditModeModal, setShowEditModeModal] = useState(false);
  const [pendingUpdates, setPendingUpdates] = useState<Partial<Task> | null>(null);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setPriority(task.priority);
      setCategory(task.category);
      setDueDate(task.due_date ? new Date(task.due_date) : null);
    }
  }, [task]);

  if (!task) {
    return (
      <View style={[styles.container, styles.centered, isDark && styles.containerDark]}>
        <Text style={[styles.errorText, isDark && styles.textDark]}>Task not found</Text>
        <TouchableOpacity style={styles.backLink} onPress={() => router.back()}>
          <Text style={styles.backLinkText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleSubmit = async () => {
    if (!title.trim()) {
      showAlert('Error', 'Please enter a task title');
      return;
    }

    const updates: Partial<Task> = {
      title: title.trim(),
      description: description.trim() || null,
      priority,
      category,
      due_date: dueDate?.toISOString() || null,
    };

    // For recurring tasks, show edit mode selection
    if (isRecurring) {
      setPendingUpdates(updates);
      setShowEditModeModal(true);
      return;
    }

    // For non-recurring tasks, just update
    await saveTask(updates);
  };

  const handleEditModeSelect = async (mode: RecurringEditMode) => {
    if (!task || !pendingUpdates) return;

    setIsSubmitting(true);

    const { error } = await editInstance(task.id, pendingUpdates, mode);

    setIsSubmitting(false);

    if (error) {
      showAlert('Error', error.message);
    } else {
      router.back();
    }
  };

  const saveTask = async (updates: Partial<Task>) => {
    setIsSubmitting(true);

    const { error } = await updateTask(task!.id, updates);

    setIsSubmitting(false);

    if (error) {
      showAlert('Error', error.message);
    } else {
      router.back();
    }
  };

  const handleDelete = () => {
    showAlert(
      'Delete Task',
      'Are you sure you want to delete this task? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setIsDeleting(true);
            const { error } = await deleteTask(task.id);
            setIsDeleting(false);

            if (error) {
              showAlert('Error', error.message);
            } else {
              router.back();
            }
          },
        },
      ]
    );
  };

  const handleToggleComplete = async () => {
    if (task.status === 'completed') {
      await uncompleteTask(task.id);
    } else {
      await completeTask(task.id);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const clearDueDate = () => {
    setDueDate(null);
  };

  const handleSkipInstance = () => {
    showAlert(
      'Skip This Occurrence',
      'This will skip just this occurrence. The task will repeat as scheduled on future dates.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Skip',
          style: 'destructive',
          onPress: async () => {
            const { error } = await skipInstance(task!.id);
            if (error) {
              showAlert('Error', error.message);
            } else {
              router.back();
            }
          },
        },
      ]
    );
  };

  const isCompleted = task.status === 'completed';

  return (
    <ScrollView
      style={[styles.container, isDark && styles.containerDark]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={20} color={isDark ? '#F7FAFC' : '#1A202C'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.textDark]}>Edit Task</Text>
        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton} disabled={isDeleting}>
          {isDeleting ? (
            <ActivityIndicator size="small" color="#F56565" />
          ) : (
            <FontAwesome name="trash" size={20} color="#F56565" />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <TouchableOpacity
          style={[
            styles.completeButton,
            isCompleted && styles.completeButtonDone,
          ]}
          onPress={handleToggleComplete}
        >
          <FontAwesome
            name={isCompleted ? 'check-circle' : 'circle-o'}
            size={24}
            color={isCompleted ? '#48BB78' : '#718096'}
          />
          <Text
            style={[
              styles.completeButtonText,
              isCompleted && styles.completeButtonTextDone,
            ]}
          >
            {isCompleted ? 'Completed' : 'Mark as complete'}
          </Text>
        </TouchableOpacity>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDark && styles.textDark]}>Title *</Text>
          <TextInput
            style={[styles.input, isDark && styles.inputDark]}
            placeholder="What needs to be done?"
            placeholderTextColor="#A0AEC0"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDark && styles.textDark]}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea, isDark && styles.inputDark]}
            placeholder="Add more details..."
            placeholderTextColor="#A0AEC0"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDark && styles.textDark]}>Priority</Text>
          <View style={styles.optionRow}>
            {PRIORITIES.map((p) => (
              <TouchableOpacity
                key={p.value}
                style={[
                  styles.optionChip,
                  priority === p.value && { backgroundColor: p.color + '30', borderColor: p.color },
                ]}
                onPress={() => setPriority(p.value)}
              >
                <View style={[styles.priorityDot, { backgroundColor: p.color }]} />
                <Text
                  style={[
                    styles.optionText,
                    priority === p.value && { color: p.color, fontWeight: '600' },
                  ]}
                >
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDark && styles.textDark]}>Category</Text>
          <View style={styles.optionRow}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c.value}
                style={[
                  styles.optionChip,
                  styles.categoryChip,
                  category === c.value && styles.optionChipActive,
                ]}
                onPress={() => setCategory(c.value)}
              >
                <Text style={styles.categoryIcon}>{c.icon}</Text>
                <Text
                  style={[
                    styles.optionText,
                    category === c.value && styles.optionTextActive,
                  ]}
                >
                  {c.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDark && styles.textDark]}>Due Date</Text>
          <View style={styles.dateRow}>
            <TouchableOpacity
              style={[styles.dateButton, isDark && styles.inputDark]}
              onPress={() => setShowDatePicker(true)}
            >
              <FontAwesome name="calendar" size={16} color="#718096" />
              <Text style={[styles.dateText, isDark && styles.textMutedDark]}>
                {dueDate
                  ? dueDate.toLocaleDateString('en-IN', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                    })
                  : 'No due date'}
              </Text>
            </TouchableOpacity>
            {dueDate && (
              <TouchableOpacity style={styles.clearButton} onPress={clearDueDate}>
                <FontAwesome name="times" size={16} color="#F56565" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={dueDate || new Date()}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateChange}
          />
        )}

        {isRecurring && (
          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDark && styles.textDark]}>Repeat</Text>
            <View style={[styles.infoBox, isDark && styles.infoBoxDark]}>
              <FontAwesome name="repeat" size={16} color="#6B46C1" />
              <Text style={[styles.infoText, isDark && styles.textDark]}>
                {isTemplate
                  ? getRecurrenceDescription(task.recurring_pattern as RecurringPattern)
                  : 'This is a recurring task instance'}
              </Text>
            </View>
            {isInstance && (
              <Text style={[styles.hint, isDark && styles.textMutedDark]}>
                Editing will show options to change this occurrence only or all future occurrences
              </Text>
            )}
          </View>
        )}

        {isInstance && (
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkipInstance}
          >
            <FontAwesome name="forward" size={16} color="#F56565" />
            <Text style={styles.skipButtonText}>Skip this occurrence</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitButtonText}>Save Changes</Text>
          )}
        </TouchableOpacity>

        {task.created_at && (
          <Text style={styles.metaText}>
            Created {new Date(task.created_at).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </Text>
        )}
      </View>

      {task && (
        <RecurringEditModal
          visible={showEditModeModal}
          onClose={() => setShowEditModeModal(false)}
          onSelect={handleEditModeSelect}
          taskTitle={task.title}
          actionType="edit"
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFAF0',
  },
  containerDark: {
    backgroundColor: '#1A202C',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
  },
  deleteButton: {
    padding: 8,
  },
  textDark: {
    color: '#F7FAFC',
  },
  errorText: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 16,
  },
  backLink: {
    padding: 12,
  },
  backLinkText: {
    color: '#F97316',
    fontSize: 16,
    fontWeight: '600',
  },
  form: {
    padding: 16,
    gap: 24,
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  completeButtonDone: {
    backgroundColor: '#48BB7820',
    borderColor: '#48BB78',
  },
  completeButtonText: {
    fontSize: 16,
    color: '#718096',
  },
  completeButtonTextDone: {
    color: '#48BB78',
    fontWeight: '600',
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1A202C',
  },
  inputDark: {
    backgroundColor: '#2D3748',
    borderColor: '#4A5568',
    color: '#F7FAFC',
  },
  textArea: {
    minHeight: 100,
    paddingTop: 14,
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  optionChipActive: {
    backgroundColor: '#F9731620',
    borderColor: '#F97316',
  },
  categoryChip: {
    gap: 4,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  categoryIcon: {
    fontSize: 14,
  },
  optionText: {
    fontSize: 14,
    color: '#718096',
  },
  optionTextActive: {
    color: '#F97316',
    fontWeight: '600',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dateButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  dateText: {
    fontSize: 16,
    color: '#4A5568',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  clearButton: {
    padding: 12,
  },
  submitButton: {
    backgroundColor: '#F97316',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  metaText: {
    fontSize: 12,
    color: '#A0AEC0',
    textAlign: 'center',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6B46C110',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  infoBoxDark: {
    backgroundColor: '#6B46C130',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#4A5568',
  },
  hint: {
    fontSize: 12,
    color: '#718096',
    marginTop: 8,
  },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FED7D7',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F56565',
  },
  skipButtonText: {
    fontSize: 14,
    color: '#F56565',
    fontWeight: '600',
  },
});
