// components/RecurringTaskCard.tsx
// Card component showing recurring task template with upcoming occurrences

import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Task } from '@/lib/types/database.types';
import { RecurringPattern } from '@/lib/types/recurring.types';
import { generateOccurrences } from '@/lib/utils/rrule';
import { format, startOfWeek, endOfWeek, addDays, isToday, isTomorrow } from 'date-fns';

interface RecurringTaskCardProps {
  task: Task;
  onPress: () => void;
}

export function RecurringTaskCard({ task, onPress }: RecurringTaskCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Generate next 7 days of occurrences
  const upcomingDates = useMemo(() => {
    if (!task.recurring_pattern) return [];

    const pattern = task.recurring_pattern as RecurringPattern;
    const now = new Date();
    const endDate = addDays(now, 7);

    const occurrences = generateOccurrences(pattern, now, endDate);
    return occurrences.slice(0, 7); // Max 7 occurrences
  }, [task.recurring_pattern]);

  const formatOccurrenceDate = (date: Date) => {
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'EEE - MMM d'); // "Mon - Jan 29" with hyphen
  };

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'urgent':
        return '#EF4444'; // Red
      case 'high':
        return '#F97316'; // Orange
      case 'medium':
        return '#EAB308'; // Yellow
      case 'low':
        return '#10B981'; // Green
      default:
        return '#8A7F76'; // Gray
    }
  };

  return (
    <TouchableOpacity
      style={[styles.card, isDark && styles.cardDark]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, isDark && styles.titleDark]} numberOfLines={2}>
            {task.title}
          </Text>
          <View style={[styles.priorityDot, { backgroundColor: getPriorityColor() }]} />
        </View>

        {/* Recurring badge */}
        <View style={styles.recurringBadge}>
          <FontAwesome name="repeat" size={12} color="#FFFFFF" />
          <Text style={styles.recurringBadgeText}>Recurring</Text>
        </View>
      </View>

      {/* Upcoming occurrences */}
      {upcomingDates.length > 0 && (
        <View style={styles.occurrencesContainer}>
          <Text style={[styles.occurrencesLabel, isDark && styles.textMutedDark]}>
            Next 7 days:
          </Text>
          <View style={styles.occurrencesList}>
            {upcomingDates.map((date, index) => (
              <View key={index} style={[styles.occurrenceChip, isDark && styles.occurrenceChipDark]}>
                <Text style={[styles.occurrenceText, isDark && styles.occurrenceTextDark]}>
                  {formatOccurrenceDate(date)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Category if present */}
      {task.category && (
        <View style={styles.footer}>
          <Text style={[styles.category, isDark && styles.categoryDark]}>
            {task.category}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#6B46C1', // Deep Purple for recurring
  },
  cardDark: {
    backgroundColor: '#3D2E25',
  },
  header: {
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#3D2617',
    marginRight: 8,
  },
  titleDark: {
    color: '#FDF8F5',
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
  },
  recurringBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6B46C1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 4,
  },
  recurringBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  occurrencesContainer: {
    marginBottom: 8,
  },
  occurrencesLabel: {
    fontSize: 12,
    color: '#8A7F76',
    marginBottom: 8,
    fontWeight: '500',
  },
  occurrencesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  occurrenceChip: {
    backgroundColor: '#F5EEEB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  occurrenceChipDark: {
    backgroundColor: '#4A3A2F',
  },
  occurrenceText: {
    fontSize: 12,
    color: '#3D2617',
    fontWeight: '500',
  },
  occurrenceTextDark: {
    color: '#FDF8F5',
  },
  footer: {
    marginTop: 4,
  },
  category: {
    fontSize: 12,
    color: '#8A7F76',
    textTransform: 'capitalize',
  },
  categoryDark: {
    color: '#A59A91',
  },
  textMutedDark: {
    color: '#A59A91',
  },
});
