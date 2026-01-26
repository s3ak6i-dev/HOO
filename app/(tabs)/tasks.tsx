import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  useColorScheme,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTaskStore } from '@/lib/stores/tasks';
import { useAuthStore } from '@/lib/stores/auth';
import { Task } from '@/lib/types/database.types';

const PRIORITY_COLORS = {
  low: '#48BB78',
  medium: '#ECC94B',
  high: '#ED8936',
  urgent: '#F56565',
};

const CATEGORY_ICONS: Record<string, string> = {
  logistics: '🚗',
  sustenance: '🍽️',
  facilities: '🏠',
  finance: '💰',
  other: '📋',
};

function TaskItem({ task, onComplete, onPress }: {
  task: Task;
  onComplete: () => void;
  onPress: () => void;
}) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const isCompleted = task.status === 'completed';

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
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function TasksScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const isLoading = useTaskStore((state) => state.isLoading);
  const filter = useTaskStore((state) => state.filter);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const completeTask = useTaskStore((state) => state.completeTask);
  const uncompleteTask = useTaskStore((state) => state.uncompleteTask);
  const setFilter = useTaskStore((state) => state.setFilter);
  const getFilteredTasks = useTaskStore((state) => state.getFilteredTasks);

  const profile = useAuthStore((state) => state.profile);

  useEffect(() => {
    if (profile?.household_id) {
      fetchTasks();
    }
  }, [profile?.household_id]);

  const filteredTasks = getFilteredTasks();

  const handleTaskComplete = async (task: Task) => {
    if (task.status === 'completed') {
      await uncompleteTask(task.id);
    } else {
      await completeTask(task.id);
    }
  };

  const StatusFilter = () => (
    <View style={styles.filterRow}>
      {(['all', 'pending', 'completed'] as const).map((status) => (
        <TouchableOpacity
          key={status}
          style={[
            styles.filterChip,
            filter.status === status && styles.filterChipActive,
          ]}
          onPress={() => setFilter({ status })}
        >
          <Text
            style={[
              styles.filterChipText,
              filter.status === status && styles.filterChipTextActive,
            ]}
          >
            {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (!profile?.household_id) {
    return (
      <View style={[styles.container, isDark && styles.containerDark]}>
        <View style={[styles.emptyState, isDark && styles.cardDark]}>
          <Text style={styles.emptyIcon}>🏠</Text>
          <Text style={[styles.emptyTitle, isDark && styles.textDark]}>
            Create a household first
          </Text>
          <Text style={[styles.emptyDescription, isDark && styles.textMutedDark]}>
            Set up your household to start creating tasks.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <StatusFilter />

      {filteredTasks.length === 0 ? (
        <View style={[styles.emptyState, isDark && styles.cardDark]}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={[styles.emptyTitle, isDark && styles.textDark]}>
            {filter.status === 'all' ? 'No tasks yet' : `No ${filter.status} tasks`}
          </Text>
          <Text style={[styles.emptyDescription, isDark && styles.textMutedDark]}>
            Tap the + button to add your first task.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onComplete={() => handleTaskComplete(item)}
              onPress={() => router.push(`/task/${item.id}` as any)}
            />
          )}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={fetchTasks}
              tintColor="#F97316"
            />
          }
        />
      )}

      {/* Voice FAB */}
      <TouchableOpacity
        style={styles.voiceFab}
        onPress={() => router.push('/task/voice' as any)}
        activeOpacity={0.8}
      >
        <FontAwesome name="microphone" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Add Task FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/task/new')}
        activeOpacity={0.8}
      >
        <FontAwesome name="plus" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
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
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  filterChipActive: {
    backgroundColor: '#F97316',
  },
  filterChipText: {
    fontSize: 14,
    color: '#718096',
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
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
    backgroundColor: '#2D3748',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#48BB78',
    borderColor: '#48BB78',
  },
  taskContent: {
    flex: 1,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A202C',
    flex: 1,
  },
  textDark: {
    color: '#F7FAFC',
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#A0AEC0',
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
    color: '#718096',
  },
  dueDateOverdue: {
    color: '#F56565',
    fontWeight: '600',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 40,
  },
  cardDark: {
    backgroundColor: '#2D3748',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 20,
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  voiceFab: {
    position: 'absolute',
    right: 20,
    bottom: 88,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6B46C1',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6B46C1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});
