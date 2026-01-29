import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTaskStore } from '@/lib/stores/tasks';
import { useAuthStore } from '@/lib/stores/auth';
import { useThemeStore } from '@/lib/stores/theme';
import { useRecurringStore } from '@/lib/stores/recurring';
import { Task } from '@/lib/types/database.types';
import { TaskItem } from '@/components/TaskItem';

export default function TasksScreen() {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';
  const router = useRouter();

  const isLoading = useTaskStore((state) => state.isLoading);
  const filter = useTaskStore((state) => state.filter);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const completeTask = useTaskStore((state) => state.completeTask);
  const uncompleteTask = useTaskStore((state) => state.uncompleteTask);
  const setFilter = useTaskStore((state) => state.setFilter);
  const getFilteredTasks = useTaskStore((state) => state.getFilteredTasks);

  const profile = useAuthStore((state) => state.profile);
  const { isRecurringTemplate } = useRecurringStore();

  useEffect(() => {
    if (profile?.household_id) {
      fetchTasks();
    }
  }, [profile?.household_id]);

  // Apply timeframe filter for pending tasks
  const applyTimeframeFilter = (tasks: Task[]) => {
    if (filter.status !== 'pending' || !filter.timeframe) {
      return tasks;
    }

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    return tasks.filter(task => {
      if (!task.due_date) return false;

      const dueDate = new Date(task.due_date);
      dueDate.setHours(0, 0, 0, 0);

      switch (filter.timeframe) {
        case 'today':
          return dueDate.getTime() === now.getTime();
        case 'week': {
          const endOfWeek = new Date(now);
          endOfWeek.setDate(endOfWeek.getDate() + 7);
          return dueDate >= now && dueDate < endOfWeek;
        }
        case 'month': {
          const endOfMonth = new Date(now);
          endOfMonth.setMonth(endOfMonth.getMonth() + 1);
          return dueDate >= now && dueDate < endOfMonth;
        }
        default:
          return true;
      }
    });
  };

  // Group recurring instances by parent_task_id
  const groupedTasks = (() => {
    const all = getFilteredTasks().filter(task => !task.archived_at);

    if (filter.view === 'recurring') {
      // Show only templates
      return all.filter(task => isRecurringTemplate(task));
    }

    // For "all" view, hide templates and show instances
    // But we'll group recurring instances by their parent for display
    const tasksMap = new Map<string, Task>();
    const recurringGroups = new Map<string, Task[]>();

    all.forEach(task => {
      if (isRecurringTemplate(task)) {
        // Skip templates in "all" view
        return;
      }

      if (task.parent_task_id) {
        // This is a recurring instance - group by parent
        if (!recurringGroups.has(task.parent_task_id)) {
          recurringGroups.set(task.parent_task_id, []);
        }
        recurringGroups.get(task.parent_task_id)!.push(task);
      } else {
        // Regular task
        tasksMap.set(task.id, task);
      }
    });

    // For each recurring group, show only the first pending instance
    // and attach the group info for display
    recurringGroups.forEach((instances, parentId) => {
      if (instances.length > 0) {
        // Find first pending instance, or first completed if all completed
        const firstPending = instances.find(i => i.status === 'pending') || instances[0];
        // Add a property to track this is representing multiple instances
        (firstPending as any).recurringInstances = instances;
        tasksMap.set(`recurring-${parentId}`, firstPending);
      }
    });

    return Array.from(tasksMap.values());
  })();

  const filteredTasks = applyTimeframeFilter(groupedTasks);

  const handleTaskComplete = async (task: Task) => {
    if (task.status === 'completed') {
      await uncompleteTask(task.id);
    } else {
      await completeTask(task.id);
    }
  };

  const StatusFilter = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.filterScrollView}
      contentContainerStyle={styles.filterRow}
    >
      {(['all', 'pending', 'completed', 'recurring'] as const).map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.filterChip,
            isDark && styles.filterChipDark,
            (item === 'recurring' ? filter.view === 'recurring' : filter.status === item) && styles.filterChipActive,
            item === 'recurring' && styles.filterChipRecurring,
          ]}
          onPress={() => {
            if (item === 'recurring') {
              setFilter({ view: 'recurring', status: 'all' });
            } else {
              setFilter({ view: 'all', status: item });
            }
          }}
        >
          <Text
            style={[
              styles.filterChipText,
              (item === 'recurring' ? filter.view === 'recurring' : filter.status === item) && styles.filterChipTextActive,
            ]}
          >
            {item === 'all' ? 'All' : item.charAt(0).toUpperCase() + item.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const TimeframeFilter = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.filterScrollView}
      contentContainerStyle={styles.filterRow}
    >
      {(['today', 'week', 'month'] as const).map((timeframe) => (
        <TouchableOpacity
          key={timeframe}
          style={[
            styles.subfilterChip,
            isDark && styles.subfilterChipDark,
            filter.timeframe === timeframe && styles.subfilterChipActive,
          ]}
          onPress={() => {
            setFilter({ timeframe });
          }}
        >
          <Text
            style={[
              styles.subfilterChipText,
              filter.timeframe === timeframe && styles.subfilterChipTextActive,
            ]}
          >
            {timeframe === 'today' ? 'Today' : timeframe === 'week' ? 'This Week' : 'This Month'}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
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
      {filter.status === 'pending' && filter.view === 'all' && <TimeframeFilter />}

      {filteredTasks.length === 0 ? (
        <View style={[styles.emptyState, isDark && styles.cardDark]}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={[styles.emptyTitle, isDark && styles.textDark]}>
            {filter.view === 'recurring'
              ? 'No recurring tasks'
              : filter.status === 'pending' && filter.timeframe
              ? `No tasks ${filter.timeframe === 'today' ? 'today' : filter.timeframe === 'week' ? 'this week' : 'this month'}`
              : filter.status === 'all'
              ? 'No tasks yet'
              : `No ${filter.status} tasks`}
          </Text>
          <Text style={[styles.emptyDescription, isDark && styles.textMutedDark]}>
            {filter.status === 'pending' && filter.timeframe
              ? 'All clear for now!'
              : 'Tap the + button to add your first task.'}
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
              showRecurringDays={filter.view !== 'recurring'}
            />
          )}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={fetchTasks}
              tintColor="#C75B39"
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
    backgroundColor: '#FDF8F5', // Warm White
  },
  containerDark: {
    backgroundColor: '#2A1F1A', // Dark background
  },
  filterScrollView: {
    maxHeight: 56,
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
    backgroundColor: '#F5EEEB', // Blush Gray
  },
  filterChipDark: {
    backgroundColor: '#3D2E25', // Dark surface
  },
  filterChipActive: {
    backgroundColor: '#C75B39', // Terracotta
  },
  filterChipRecurring: {
    // Special styling for recurring chip when active
  },
  filterChipText: {
    fontSize: 14,
    color: '#8A7F76', // Text muted
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  subfilterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F5EEEB', // Blush Gray
    borderWidth: 1,
    borderColor: '#E5D9D1',
  },
  subfilterChipDark: {
    backgroundColor: '#3D2E25', // Dark surface
    borderColor: '#4A3A2F',
  },
  subfilterChipActive: {
    backgroundColor: '#6B8CAE', // Dusty Blue (secondary)
    borderColor: '#6B8CAE',
  },
  subfilterChipText: {
    fontSize: 13,
    color: '#8A7F76', // Text muted
    fontWeight: '500',
  },
  subfilterChipTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  textDark: {
    color: '#FDF8F5', // Warm White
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
    backgroundColor: '#3D2E25', // Dark surface
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3D3229', // Brown Black
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#8A7F76', // Text muted
    textAlign: 'center',
    lineHeight: 20,
  },
  textMutedDark: {
    color: '#A89888', // Dark muted
  },
  voiceFab: {
    position: 'absolute',
    right: 20,
    bottom: 88,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6B8CAE', // Dusty Blue (secondary)
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6B8CAE',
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
    backgroundColor: '#C75B39', // Terracotta
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C75B39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});
