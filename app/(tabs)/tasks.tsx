import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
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

  // Filter out recurring templates (only show instances)
  const filteredTasks = getFilteredTasks().filter(task => {
    // Hide archived tasks
    if (task.archived_at) return false;
    // Hide recurring templates (they're not actual tasks to complete)
    if (isRecurringTemplate(task)) return false;
    return true;
  });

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
            isDark && styles.filterChipDark,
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
  filterChipText: {
    fontSize: 14,
    color: '#8A7F76', // Text muted
    fontWeight: '500',
  },
  filterChipTextActive: {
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
