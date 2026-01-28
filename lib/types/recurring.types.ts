// lib/types/recurring.types.ts
// Types for recurring task patterns and exceptions

/**
 * Supported recurrence frequencies
 * Matches iCalendar RFC-5545 FREQ values used by rrule library
 */
export type RecurrenceFrequency = 'daily' | 'weekly' | 'monthly';

/**
 * Days of the week for weekly recurrence
 * 0 = Sunday, 6 = Saturday (matches JavaScript Date.getDay())
 */
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Day labels for UI display
 */
export const DAY_LABELS: Record<DayOfWeek, string> = {
  0: 'Sun',
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
  6: 'Sat',
};

export const DAY_LABELS_FULL: Record<DayOfWeek, string> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
};

/**
 * Recurrence pattern stored in tasks.recurring_pattern JSONB column
 * Uses rrule string format for compatibility with rrule.js library
 */
export interface RecurringPattern {
  /** RRULE string (e.g., "FREQ=WEEKLY;BYDAY=SU;INTERVAL=1") */
  rrule: string;

  /** Start date in ISO format (the first occurrence date) */
  dtstart: string;

  /** Optional end date in ISO format (null = forever) */
  until: string | null;

  /** User's timezone for proper DST handling */
  timezone: string;

  /** Days ahead to generate instances (default: 7) */
  generate_ahead_days: number;
}

/**
 * User-friendly input for creating recurrence patterns
 * Converted to RRULE format before storage
 */
export interface RecurrenceInput {
  /** How often the task repeats */
  frequency: RecurrenceFrequency;

  /** Every X days/weeks/months (default: 1) */
  interval: number;

  /** For weekly: which days of the week (required if frequency is 'weekly') */
  daysOfWeek?: DayOfWeek[];

  /** For monthly: which day of the month (1-31, or -1 for last day) */
  dayOfMonth?: number;

  /** When the recurrence starts */
  startDate: Date;

  /** When the recurrence ends (null = forever) */
  endDate?: Date | null;
}

/**
 * Exception reason for skipped/modified occurrences
 */
export type ExceptionReason = 'skipped' | 'modified';

/**
 * Recurring exception record
 */
export interface RecurringException {
  id: string;
  parent_task_id: string;
  exception_date: string;
  reason: ExceptionReason;
  created_at: string;
}

/**
 * Insert type for recurring exceptions
 */
export interface RecurringExceptionInsert {
  parent_task_id: string;
  exception_date: string;
  reason: ExceptionReason;
}

/**
 * Edit mode when modifying a recurring task instance
 */
export type RecurringEditMode = 'this' | 'future' | 'all';

/**
 * Labels for edit mode options in UI
 */
export const EDIT_MODE_LABELS: Record<RecurringEditMode, { title: string; description: string }> = {
  this: {
    title: 'This occurrence only',
    description: 'Changes will only apply to this specific date',
  },
  future: {
    title: 'This and future occurrences',
    description: 'Changes will apply to this date and all following dates',
  },
  all: {
    title: 'All occurrences',
    description: 'Changes will apply to all pending occurrences',
  },
};

/**
 * Frequency labels for UI display
 */
export const FREQUENCY_LABELS: Record<RecurrenceFrequency, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
};

/**
 * Generate human-readable description of a recurrence pattern
 */
export function getRecurrenceDescription(pattern: RecurringPattern | null): string {
  if (!pattern) return 'Does not repeat';

  // Parse the rrule string to extract frequency and other details
  const rrule = pattern.rrule;

  if (rrule.includes('FREQ=DAILY')) {
    const intervalMatch = rrule.match(/INTERVAL=(\d+)/);
    const interval = intervalMatch ? parseInt(intervalMatch[1], 10) : 1;
    return interval === 1 ? 'Every day' : `Every ${interval} days`;
  }

  if (rrule.includes('FREQ=WEEKLY')) {
    const intervalMatch = rrule.match(/INTERVAL=(\d+)/);
    const interval = intervalMatch ? parseInt(intervalMatch[1], 10) : 1;

    const daysMatch = rrule.match(/BYDAY=([A-Z,]+)/);
    if (daysMatch) {
      const dayMap: Record<string, string> = {
        'SU': 'Sun', 'MO': 'Mon', 'TU': 'Tue', 'WE': 'Wed',
        'TH': 'Thu', 'FR': 'Fri', 'SA': 'Sat'
      };
      const days = daysMatch[1].split(',').map(d => dayMap[d] || d);

      if (days.length === 7) {
        return 'Every day';
      }
      if (days.length === 5 && !days.includes('Sat') && !days.includes('Sun')) {
        return interval === 1 ? 'Every weekday' : `Every ${interval} weeks on weekdays`;
      }

      const daysStr = days.join(', ');
      return interval === 1 ? `Every ${daysStr}` : `Every ${interval} weeks on ${daysStr}`;
    }

    return interval === 1 ? 'Every week' : `Every ${interval} weeks`;
  }

  if (rrule.includes('FREQ=MONTHLY')) {
    const intervalMatch = rrule.match(/INTERVAL=(\d+)/);
    const interval = intervalMatch ? parseInt(intervalMatch[1], 10) : 1;

    const dayMatch = rrule.match(/BYMONTHDAY=(-?\d+)/);
    if (dayMatch) {
      const day = parseInt(dayMatch[1], 10);
      const dayStr = day === -1 ? 'last day' : `day ${day}`;
      return interval === 1 ? `Monthly on ${dayStr}` : `Every ${interval} months on ${dayStr}`;
    }

    return interval === 1 ? 'Every month' : `Every ${interval} months`;
  }

  return 'Custom recurrence';
}
