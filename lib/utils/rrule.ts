// lib/utils/rrule.ts
// RRULE utilities for recurring task pattern management
// Uses rrule library for RFC-5545 compliant recurrence rules

import { RRule, Weekday, Options as RRuleOptions } from 'rrule';
import { toZonedTime, fromZonedTime, formatInTimeZone } from 'date-fns-tz';
import { addDays, startOfDay, parseISO, isValid } from 'date-fns';
import {
  RecurrenceFrequency,
  RecurrenceInput,
  RecurringPattern,
  DayOfWeek,
} from '../types/recurring.types';

/**
 * Map from DayOfWeek (0-6) to rrule Weekday constants
 */
const WEEKDAY_MAP: Record<DayOfWeek, Weekday> = {
  0: RRule.SU,
  1: RRule.MO,
  2: RRule.TU,
  3: RRule.WE,
  4: RRule.TH,
  5: RRule.FR,
  6: RRule.SA,
};

/**
 * Map from RecurrenceFrequency to rrule Frequency
 */
const FREQUENCY_MAP: Record<RecurrenceFrequency, number> = {
  daily: RRule.DAILY,
  weekly: RRule.WEEKLY,
  monthly: RRule.MONTHLY,
};

/**
 * Get user's timezone or fallback to Asia/Kolkata (India)
 */
export function getUserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
  } catch {
    return 'Asia/Kolkata';
  }
}

/**
 * Create an RRULE string from user-friendly input
 *
 * @param input - User-friendly recurrence configuration
 * @returns RRULE string (e.g., "FREQ=WEEKLY;BYDAY=SU,MO;INTERVAL=1")
 */
export function createRRuleString(input: RecurrenceInput): string {
  const options: Partial<RRuleOptions> = {
    freq: FREQUENCY_MAP[input.frequency],
    interval: input.interval || 1,
    dtstart: input.startDate,
  };

  // Add days of week for weekly frequency
  if (input.frequency === 'weekly' && input.daysOfWeek && input.daysOfWeek.length > 0) {
    options.byweekday = input.daysOfWeek.map(day => WEEKDAY_MAP[day]);
  }

  // Add day of month for monthly frequency
  if (input.frequency === 'monthly' && input.dayOfMonth !== undefined) {
    options.bymonthday = input.dayOfMonth;
  }

  // Add end date if specified
  if (input.endDate) {
    options.until = input.endDate;
  }

  const rule = new RRule(options);

  // Return the RRULE string without DTSTART (we store dtstart separately)
  const ruleStr = rule.toString();
  // Remove DTSTART and RRULE: prefix from the string as we store it in the pattern object
  // Also clean up any extra whitespace
  return ruleStr
    .replace(/DTSTART:[^\n;]+;?/g, '')
    .replace(/RRULE:/g, '') // Remove all RRULE: prefixes
    .trim()
    .replace(/\s+/g, '');
}

/**
 * Create a complete RecurringPattern object for storage
 *
 * @param input - User-friendly recurrence configuration
 * @param timezone - User's timezone (defaults to detected timezone)
 * @returns RecurringPattern object ready for database storage
 */
export function createRecurringPattern(
  input: RecurrenceInput,
  timezone: string = getUserTimezone()
): RecurringPattern {
  const rruleString = createRRuleString(input);

  return {
    rrule: rruleString,
    dtstart: input.startDate.toISOString(),
    until: input.endDate?.toISOString() || null,
    timezone,
    generate_ahead_days: 7, // Default: generate 7 days ahead
  };
}

/**
 * Generate occurrence dates from a recurring pattern
 *
 * @param pattern - Stored recurring pattern
 * @param startDate - Start of range to generate (default: now)
 * @param endDate - End of range to generate (default: startDate + generate_ahead_days)
 * @returns Array of occurrence dates in UTC
 */
export function generateOccurrences(
  pattern: RecurringPattern,
  startDate?: Date,
  endDate?: Date
): Date[] {
  const { rrule: rruleString, dtstart, timezone, generate_ahead_days } = pattern;

  // Parse the dtstart
  const dtstartDate = parseISO(dtstart);
  if (!isValid(dtstartDate)) {
    console.error('[generateOccurrences] Invalid dtstart in pattern:', dtstart);
    return [];
  }

  // Default range
  const rangeStart = startDate || new Date();
  const rangeEnd = endDate || addDays(rangeStart, generate_ahead_days || 7);

  console.log('[generateOccurrences] Input:', {
    rruleString,
    dtstart,
    timezone,
    rangeStart: rangeStart.toISOString(),
    rangeEnd: rangeEnd.toISOString(),
  });

  try {
    // Clean the rrule string (remove extra whitespace/newlines)
    const cleanRrule = rruleString.trim().replace(/\s+/g, '');
    console.log('[generateOccurrences] Cleaned RRULE:', cleanRrule);

    // Reconstruct the RRule with dtstart
    const ruleString = `DTSTART:${formatRRuleDate(dtstartDate)}\nRRULE:${cleanRrule}`;
    console.log('[generateOccurrences] Full RRULE string:', ruleString);

    const rule = RRule.fromString(ruleString);

    // Generate occurrences in the range
    const occurrences = rule.between(rangeStart, rangeEnd, true);
    console.log('[generateOccurrences] Raw occurrences from rrule.between():', occurrences.length, occurrences.map(d => d.toISOString()));

    // Convert to UTC for storage, respecting the pattern's timezone
    return occurrences.map(date => {
      // The rrule library returns dates, convert to UTC using fromZonedTime
      return fromZonedTime(date, timezone);
    });
  } catch (error) {
    console.error('Error generating occurrences:', error);
    return [];
  }
}

/**
 * Format a date for RRULE DTSTART
 */
function formatRRuleDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/**
 * Parse natural language to recurrence input (basic patterns)
 * Note: For complex patterns, use the recurrence picker UI
 *
 * @param text - Natural language text (e.g., "every day", "every Monday")
 * @param startDate - When the recurrence starts
 * @returns RecurrenceInput or null if can't parse
 */
export function parseNaturalLanguage(
  text: string,
  startDate: Date = new Date()
): RecurrenceInput | null {
  const lowercaseText = text.toLowerCase().trim();

  // Daily patterns
  if (lowercaseText.includes('every day') || lowercaseText.includes('daily')) {
    return {
      frequency: 'daily',
      interval: 1,
      startDate,
    };
  }

  // Every other day
  if (lowercaseText.includes('every other day') || lowercaseText.includes('alternate day')) {
    return {
      frequency: 'daily',
      interval: 2,
      startDate,
    };
  }

  // Weekday patterns
  const dayPatterns: { pattern: RegExp; days: DayOfWeek[] }[] = [
    { pattern: /every\s+sunday/i, days: [0] },
    { pattern: /every\s+monday/i, days: [1] },
    { pattern: /every\s+tuesday/i, days: [2] },
    { pattern: /every\s+wednesday/i, days: [3] },
    { pattern: /every\s+thursday/i, days: [4] },
    { pattern: /every\s+friday/i, days: [5] },
    { pattern: /every\s+saturday/i, days: [6] },
    { pattern: /every\s+weekday/i, days: [1, 2, 3, 4, 5] },
    { pattern: /every\s+weekend/i, days: [0, 6] },
  ];

  for (const { pattern, days } of dayPatterns) {
    if (pattern.test(lowercaseText)) {
      return {
        frequency: 'weekly',
        interval: 1,
        daysOfWeek: days,
        startDate,
      };
    }
  }

  // Weekly patterns
  if (lowercaseText.includes('every week') || lowercaseText.includes('weekly')) {
    return {
      frequency: 'weekly',
      interval: 1,
      daysOfWeek: [startDate.getDay() as DayOfWeek],
      startDate,
    };
  }

  // Monthly patterns
  if (lowercaseText.includes('every month') || lowercaseText.includes('monthly')) {
    return {
      frequency: 'monthly',
      interval: 1,
      dayOfMonth: startDate.getDate(),
      startDate,
    };
  }

  // Can't parse
  return null;
}

/**
 * Get the next occurrence date from a pattern
 *
 * @param pattern - Stored recurring pattern
 * @param after - Date to find next occurrence after (default: now)
 * @returns Next occurrence date or null if pattern has ended
 */
export function getNextOccurrence(
  pattern: RecurringPattern,
  after: Date = new Date()
): Date | null {
  const occurrences = generateOccurrences(pattern, after, addDays(after, 365));
  return occurrences.length > 0 ? occurrences[0] : null;
}

/**
 * Check if a date matches an occurrence in the pattern
 *
 * @param pattern - Stored recurring pattern
 * @param date - Date to check
 * @returns true if the date is an occurrence
 */
export function isOccurrence(pattern: RecurringPattern, date: Date): boolean {
  const dayStart = startOfDay(date);
  const dayEnd = addDays(dayStart, 1);

  const occurrences = generateOccurrences(pattern, dayStart, dayEnd);
  return occurrences.some(occ => {
    const occDay = startOfDay(occ);
    return occDay.getTime() === dayStart.getTime();
  });
}

/**
 * Convert RecurrenceInput back to a friendly display format
 *
 * @param input - Recurrence input configuration
 * @returns Human-readable string
 */
export function formatRecurrenceInput(input: RecurrenceInput): string {
  const { frequency, interval, daysOfWeek, dayOfMonth } = input;

  if (frequency === 'daily') {
    return interval === 1 ? 'Every day' : `Every ${interval} days`;
  }

  if (frequency === 'weekly') {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    if (daysOfWeek && daysOfWeek.length > 0) {
      if (daysOfWeek.length === 7) {
        return 'Every day';
      }
      if (
        daysOfWeek.length === 5 &&
        daysOfWeek.every(d => d >= 1 && d <= 5)
      ) {
        return interval === 1 ? 'Every weekday' : `Every ${interval} weeks on weekdays`;
      }

      const days = daysOfWeek.map(d => dayNames[d]).join(', ');
      return interval === 1 ? `Every ${days}` : `Every ${interval} weeks on ${days}`;
    }

    return interval === 1 ? 'Every week' : `Every ${interval} weeks`;
  }

  if (frequency === 'monthly') {
    const dayStr = dayOfMonth === -1 ? 'last day' : `day ${dayOfMonth}`;
    return interval === 1 ? `Monthly on ${dayStr}` : `Every ${interval} months on ${dayStr}`;
  }

  return 'Custom recurrence';
}
