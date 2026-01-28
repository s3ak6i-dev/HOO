// components/RecurringEditModal.tsx
// Modal for selecting how to edit a recurring task instance

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  useColorScheme,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import {
  RecurringEditMode,
  EDIT_MODE_LABELS,
} from '@/lib/types/recurring.types';

interface RecurringEditModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (mode: RecurringEditMode) => void;
  taskTitle: string;
  actionType: 'edit' | 'delete' | 'complete';
}

export function RecurringEditModal({
  visible,
  onClose,
  onSelect,
  taskTitle,
  actionType,
}: RecurringEditModalProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const getTitle = () => {
    switch (actionType) {
      case 'edit':
        return 'Edit Recurring Task';
      case 'delete':
        return 'Delete Recurring Task';
      case 'complete':
        return 'Complete Recurring Task';
      default:
        return 'Recurring Task';
    }
  };

  const getDescription = () => {
    switch (actionType) {
      case 'edit':
        return 'This is a recurring task. Which occurrences would you like to edit?';
      case 'delete':
        return 'This is a recurring task. Which occurrences would you like to delete?';
      case 'complete':
        return 'This is a recurring task. Which occurrences would you like to mark as complete?';
      default:
        return 'Choose how to apply this change.';
    }
  };

  const handleSelect = (mode: RecurringEditMode) => {
    onSelect(mode);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={[styles.modalContent, isDark && styles.modalContentDark]}
          onStartShouldSetResponder={() => true}
        >
          {/* Header */}
          <View style={styles.header}>
            <FontAwesome name="repeat" size={24} color="#6B46C1" />
            <Text style={[styles.title, isDark && styles.textDark]}>
              {getTitle()}
            </Text>
          </View>

          {/* Task Name */}
          <Text
            style={[styles.taskName, isDark && styles.textDark]}
            numberOfLines={2}
          >
            "{taskTitle}"
          </Text>

          {/* Description */}
          <Text style={[styles.description, isDark && styles.textMutedDark]}>
            {getDescription()}
          </Text>

          {/* Options */}
          <View style={styles.options}>
            <TouchableOpacity
              style={[styles.option, isDark && styles.optionDark]}
              onPress={() => handleSelect('this')}
            >
              <View style={styles.optionIcon}>
                <FontAwesome name="calendar" size={20} color="#6B46C1" />
              </View>
              <View style={styles.optionText}>
                <Text style={[styles.optionTitle, isDark && styles.textDark]}>
                  {EDIT_MODE_LABELS.this.title}
                </Text>
                <Text
                  style={[styles.optionDescription, isDark && styles.textMutedDark]}
                >
                  {EDIT_MODE_LABELS.this.description}
                </Text>
              </View>
              <FontAwesome name="chevron-right" size={14} color="#A0AEC0" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.option, isDark && styles.optionDark]}
              onPress={() => handleSelect('future')}
            >
              <View style={styles.optionIcon}>
                <FontAwesome name="calendar-plus-o" size={20} color="#6B46C1" />
              </View>
              <View style={styles.optionText}>
                <Text style={[styles.optionTitle, isDark && styles.textDark]}>
                  {EDIT_MODE_LABELS.future.title}
                </Text>
                <Text
                  style={[styles.optionDescription, isDark && styles.textMutedDark]}
                >
                  {EDIT_MODE_LABELS.future.description}
                </Text>
              </View>
              <FontAwesome name="chevron-right" size={14} color="#A0AEC0" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.option, isDark && styles.optionDark]}
              onPress={() => handleSelect('all')}
            >
              <View style={styles.optionIcon}>
                <FontAwesome name="calendar-check-o" size={20} color="#6B46C1" />
              </View>
              <View style={styles.optionText}>
                <Text style={[styles.optionTitle, isDark && styles.textDark]}>
                  {EDIT_MODE_LABELS.all.title}
                </Text>
                <Text
                  style={[styles.optionDescription, isDark && styles.textMutedDark]}
                >
                  {EDIT_MODE_LABELS.all.description}
                </Text>
              </View>
              <FontAwesome name="chevron-right" size={14} color="#A0AEC0" />
            </TouchableOpacity>
          </View>

          {/* Cancel Button */}
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
  },
  modalContentDark: {
    backgroundColor: '#2D3748',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
  },
  taskName: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#4A5568',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
    marginBottom: 20,
  },
  textDark: {
    color: '#F7FAFC',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  options: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  optionDark: {
    backgroundColor: '#1A202C',
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6B46C120',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: 12,
    color: '#718096',
  },
  cancelButton: {
    marginTop: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    color: '#718096',
  },
});
