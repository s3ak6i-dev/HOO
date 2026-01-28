// components/RecurrencePicker.tsx
// Recurrence picker for setting task repeat patterns

import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  Modal,
  ScrollView,
  Platform,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  RecurrenceInput,
  RecurrenceFrequency,
  DayOfWeek,
  DAY_LABELS,
  FREQUENCY_LABELS,
} from '@/lib/types/recurring.types';
import { formatRecurrenceInput } from '@/lib/utils/rrule';

interface RecurrencePickerProps {
  value: RecurrenceInput | null;
  onChange: (value: RecurrenceInput | null) => void;
  startDate?: Date;
}

const FREQUENCIES: RecurrenceFrequency[] = ['daily', 'weekly', 'monthly'];

const ALL_DAYS: DayOfWeek[] = [0, 1, 2, 3, 4, 5, 6];

export function RecurrencePicker({
  value,
  onChange,
  startDate = new Date(),
}: RecurrencePickerProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [localValue, setLocalValue] = useState<RecurrenceInput | null>(value);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  // Reset local value when modal opens
  const handleOpenModal = useCallback(() => {
    setLocalValue(value || {
      frequency: 'weekly',
      interval: 1,
      daysOfWeek: [startDate.getDay() as DayOfWeek],
      startDate,
    });
    setIsModalVisible(true);
  }, [value, startDate]);

  const handleSave = useCallback(() => {
    onChange(localValue);
    setIsModalVisible(false);
  }, [localValue, onChange]);

  const handleClear = useCallback(() => {
    onChange(null);
    setIsModalVisible(false);
  }, [onChange]);

  const handleFrequencyChange = useCallback((freq: RecurrenceFrequency) => {
    setLocalValue(prev => {
      if (!prev) return prev;

      const newValue: RecurrenceInput = {
        ...prev,
        frequency: freq,
      };

      // Set defaults based on frequency
      if (freq === 'daily') {
        delete newValue.daysOfWeek;
        delete newValue.dayOfMonth;
      } else if (freq === 'weekly') {
        newValue.daysOfWeek = prev.daysOfWeek || [startDate.getDay() as DayOfWeek];
        delete newValue.dayOfMonth;
      } else if (freq === 'monthly') {
        newValue.dayOfMonth = prev.dayOfMonth || startDate.getDate();
        delete newValue.daysOfWeek;
      }

      return newValue;
    });
  }, [startDate]);

  const handleIntervalChange = useCallback((delta: number) => {
    setLocalValue(prev => {
      if (!prev) return prev;
      const newInterval = Math.max(1, Math.min(99, (prev.interval || 1) + delta));
      return { ...prev, interval: newInterval };
    });
  }, []);

  const toggleDayOfWeek = useCallback((day: DayOfWeek) => {
    setLocalValue(prev => {
      if (!prev) return prev;
      const currentDays = prev.daysOfWeek || [];
      const newDays = currentDays.includes(day)
        ? currentDays.filter(d => d !== day)
        : [...currentDays, day].sort();

      // Ensure at least one day is selected
      if (newDays.length === 0) return prev;

      return { ...prev, daysOfWeek: newDays as DayOfWeek[] };
    });
  }, []);

  const handleDayOfMonthChange = useCallback((delta: number) => {
    setLocalValue(prev => {
      if (!prev) return prev;
      const current = prev.dayOfMonth || 1;
      let newDay = current + delta;

      // Handle special case: -1 means last day of month
      if (current === 1 && delta < 0) {
        newDay = -1; // Last day
      } else if (current === -1 && delta > 0) {
        newDay = 1; // First day
      } else if (newDay < -1) {
        newDay = 31;
      } else if (newDay > 31) {
        newDay = -1;
      } else if (newDay === 0) {
        newDay = delta > 0 ? 1 : -1;
      }

      return { ...prev, dayOfMonth: newDay };
    });
  }, []);

  const handleEndDateChange = useCallback((event: any, date?: Date) => {
    setShowEndDatePicker(Platform.OS === 'ios');
    if (date) {
      setLocalValue(prev => prev ? { ...prev, endDate: date } : prev);
    }
  }, []);

  const clearEndDate = useCallback(() => {
    setLocalValue(prev => prev ? { ...prev, endDate: null } : prev);
  }, []);

  // Display text for the button
  const displayText = useMemo(() => {
    if (!value) return 'Does not repeat';
    return formatRecurrenceInput(value);
  }, [value]);

  // Get day of month display text
  const getDayOfMonthText = (day: number): string => {
    if (day === -1) return 'Last day';
    const suffix = ['th', 'st', 'nd', 'rd'];
    const v = day % 100;
    return `${day}${suffix[(v - 20) % 10] || suffix[v] || suffix[0]}`;
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.button, isDark && styles.buttonDark]}
        onPress={handleOpenModal}
      >
        <FontAwesome
          name="repeat"
          size={16}
          color={value ? '#6B46C1' : '#718096'}
        />
        <Text
          style={[
            styles.buttonText,
            isDark && styles.textDark,
            value && styles.buttonTextActive,
          ]}
        >
          {displayText}
        </Text>
        <FontAwesome name="chevron-right" size={12} color="#A0AEC0" />
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={[styles.modalContainer, isDark && styles.modalContainerDark]}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
              <Text style={[styles.cancelText, isDark && styles.textDark]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <Text style={[styles.modalTitle, isDark && styles.textDark]}>
              Repeat
            </Text>
            <TouchableOpacity onPress={handleSave}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Frequency Selection */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, isDark && styles.textDark]}>
                Frequency
              </Text>
              <View style={styles.frequencyRow}>
                {FREQUENCIES.map(freq => (
                  <TouchableOpacity
                    key={freq}
                    style={[
                      styles.frequencyChip,
                      localValue?.frequency === freq && styles.frequencyChipActive,
                    ]}
                    onPress={() => handleFrequencyChange(freq)}
                  >
                    <Text
                      style={[
                        styles.frequencyText,
                        localValue?.frequency === freq && styles.frequencyTextActive,
                      ]}
                    >
                      {FREQUENCY_LABELS[freq]}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Interval */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, isDark && styles.textDark]}>
                Every
              </Text>
              <View style={styles.intervalRow}>
                <TouchableOpacity
                  style={styles.intervalButton}
                  onPress={() => handleIntervalChange(-1)}
                >
                  <FontAwesome name="minus" size={16} color="#6B46C1" />
                </TouchableOpacity>
                <Text style={[styles.intervalValue, isDark && styles.textDark]}>
                  {localValue?.interval || 1}
                </Text>
                <TouchableOpacity
                  style={styles.intervalButton}
                  onPress={() => handleIntervalChange(1)}
                >
                  <FontAwesome name="plus" size={16} color="#6B46C1" />
                </TouchableOpacity>
                <Text style={[styles.intervalLabel, isDark && styles.textMutedDark]}>
                  {localValue?.frequency === 'daily' && 'day(s)'}
                  {localValue?.frequency === 'weekly' && 'week(s)'}
                  {localValue?.frequency === 'monthly' && 'month(s)'}
                </Text>
              </View>
            </View>

            {/* Days of Week (for weekly) */}
            {localValue?.frequency === 'weekly' && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, isDark && styles.textDark]}>
                  On these days
                </Text>
                <View style={styles.daysRow}>
                  {ALL_DAYS.map(day => (
                    <TouchableOpacity
                      key={day}
                      style={[
                        styles.dayChip,
                        localValue.daysOfWeek?.includes(day) && styles.dayChipActive,
                      ]}
                      onPress={() => toggleDayOfWeek(day)}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          localValue.daysOfWeek?.includes(day) && styles.dayTextActive,
                        ]}
                      >
                        {DAY_LABELS[day]}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Day of Month (for monthly) */}
            {localValue?.frequency === 'monthly' && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, isDark && styles.textDark]}>
                  On day
                </Text>
                <View style={styles.intervalRow}>
                  <TouchableOpacity
                    style={styles.intervalButton}
                    onPress={() => handleDayOfMonthChange(-1)}
                  >
                    <FontAwesome name="minus" size={16} color="#6B46C1" />
                  </TouchableOpacity>
                  <Text style={[styles.intervalValue, isDark && styles.textDark]}>
                    {getDayOfMonthText(localValue.dayOfMonth || 1)}
                  </Text>
                  <TouchableOpacity
                    style={styles.intervalButton}
                    onPress={() => handleDayOfMonthChange(1)}
                  >
                    <FontAwesome name="plus" size={16} color="#6B46C1" />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.hint, isDark && styles.textMutedDark]}>
                  Select "Last day" for tasks that should repeat on the last day of each month
                </Text>
              </View>
            )}

            {/* End Date (Optional) */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, isDark && styles.textDark]}>
                Ends
              </Text>
              <View style={styles.endDateRow}>
                <TouchableOpacity
                  style={[
                    styles.endDateOption,
                    !localValue?.endDate && styles.endDateOptionActive,
                  ]}
                  onPress={clearEndDate}
                >
                  <Text
                    style={[
                      styles.endDateText,
                      !localValue?.endDate && styles.endDateTextActive,
                    ]}
                  >
                    Never
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.endDateOption,
                    localValue?.endDate && styles.endDateOptionActive,
                  ]}
                  onPress={() => setShowEndDatePicker(true)}
                >
                  <Text
                    style={[
                      styles.endDateText,
                      localValue?.endDate && styles.endDateTextActive,
                    ]}
                  >
                    {localValue?.endDate
                      ? localValue.endDate.toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })
                      : 'On date...'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {showEndDatePicker && (
              <DateTimePicker
                value={localValue?.endDate || new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleEndDateChange}
                minimumDate={startDate}
              />
            )}

            {/* Clear Recurrence */}
            <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
              <FontAwesome name="times-circle" size={18} color="#F56565" />
              <Text style={styles.clearText}>Remove recurrence</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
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
  buttonDark: {
    backgroundColor: '#2D3748',
    borderColor: '#4A5568',
  },
  buttonText: {
    flex: 1,
    fontSize: 16,
    color: '#4A5568',
  },
  buttonTextActive: {
    color: '#6B46C1',
    fontWeight: '500',
  },
  textDark: {
    color: '#F7FAFC',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFAF0',
  },
  modalContainerDark: {
    backgroundColor: '#1A202C',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  cancelText: {
    fontSize: 16,
    color: '#718096',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
  },
  saveText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B46C1',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 12,
  },
  frequencyRow: {
    flexDirection: 'row',
    gap: 8,
  },
  frequencyChip: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  frequencyChipActive: {
    borderColor: '#6B46C1',
    backgroundColor: '#6B46C120',
  },
  frequencyText: {
    fontSize: 14,
    color: '#718096',
  },
  frequencyTextActive: {
    color: '#6B46C1',
    fontWeight: '600',
  },
  intervalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  intervalButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6B46C120',
    justifyContent: 'center',
    alignItems: 'center',
  },
  intervalValue: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1A202C',
    minWidth: 50,
    textAlign: 'center',
  },
  intervalLabel: {
    fontSize: 16,
    color: '#718096',
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayChip: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayChipActive: {
    borderColor: '#6B46C1',
    backgroundColor: '#6B46C1',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#718096',
  },
  dayTextActive: {
    color: '#FFFFFF',
  },
  hint: {
    fontSize: 12,
    color: '#718096',
    marginTop: 8,
  },
  endDateRow: {
    flexDirection: 'row',
    gap: 8,
  },
  endDateOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  endDateOptionActive: {
    borderColor: '#6B46C1',
    backgroundColor: '#6B46C120',
  },
  endDateText: {
    fontSize: 14,
    color: '#718096',
  },
  endDateTextActive: {
    color: '#6B46C1',
    fontWeight: '600',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    marginTop: 16,
  },
  clearText: {
    fontSize: 14,
    color: '#F56565',
  },
});
