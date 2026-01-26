import { useState } from 'react';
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
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import { VoiceFAB } from '@/components/VoiceFAB';
import { useVoiceRecorder } from '@/lib/hooks/useVoiceRecorder';
import { transcribeAudio } from '@/lib/services/transcription';
import { parseTaskFromText, ParsedTask } from '@/lib/services/taskParser';
import { useTaskStore } from '@/lib/stores/tasks';
import { TaskPriority, TaskCategory } from '@/lib/types/database.types';
import { isOpenAIConfigured } from '@/lib/openai';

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

type VoiceStep = 'recording' | 'transcribing' | 'parsing' | 'preview';

const showAlert = (title: string, message: string) => {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

export default function VoiceCaptureScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const { status, duration, startRecording, stopRecording, cancelRecording } = useVoiceRecorder();
  const createTask = useTaskStore((state) => state.createTask);

  const [step, setStep] = useState<VoiceStep>('recording');
  const [transcribedText, setTranscribedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Parsed task fields (editable)
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState<TaskCategory>('other');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Check if OpenAI is configured
  const apiConfigured = isOpenAIConfigured();

  const handleRecordPress = async () => {
    console.log('handleRecordPress called, current status:', status);

    if (status === 'recording') {
      // Stop recording and process
      console.log('Stopping recording...');
      const audioUri = await stopRecording();
      console.log('Recording stopped, audioUri:', audioUri);

      if (audioUri) {
        await processRecording(audioUri);
      } else {
        console.error('No audio URI returned from stopRecording');
        setError('Failed to capture audio. Please try again.');
      }
    } else if (status === 'idle') {
      // Start recording
      console.log('Starting recording...');
      setError(null);
      await startRecording();
      console.log('Recording started');
    }
  };

  const processRecording = async (audioUri: string) => {
    setIsProcessing(true);
    console.log('Processing recording from:', audioUri);

    try {
      // Step 1: Transcribe
      setStep('transcribing');
      console.log('Starting transcription...');
      const transcription = await transcribeAudio(audioUri);
      console.log('Transcription result:', transcription);

      if (transcription.error) {
        console.error('Transcription error:', transcription.error);
        setError(transcription.error);
        setStep('recording');
        setIsProcessing(false);
        return;
      }

      if (!transcription.text) {
        console.error('No text in transcription');
        setError('Could not transcribe audio. Please try again.');
        setStep('recording');
        setIsProcessing(false);
        return;
      }

      setTranscribedText(transcription.text);

      // Step 2: Parse with AI
      setStep('parsing');
      const parseResult = await parseTaskFromText(transcription.text);

      if (parseResult.error || !parseResult.task) {
        setError(parseResult.error || 'Failed to parse task');
        // Still show preview with transcribed text as title
        setTitle(transcription.text);
        setStep('preview');
        setIsProcessing(false);
        return;
      }

      // Populate fields with parsed data
      populateFromParsedTask(parseResult.task);
      setStep('preview');
    } catch (err) {
      console.error('Processing error:', err);
      setError(err instanceof Error ? err.message : 'Processing failed');
      setStep('recording');
    } finally {
      setIsProcessing(false);
    }
  };

  const populateFromParsedTask = (task: ParsedTask) => {
    setTitle(task.title);
    setDescription(task.description || '');
    setPriority(task.priority);
    setCategory(task.category);
    setDueDate(task.due_date ? new Date(task.due_date) : null);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      showAlert('Error', 'Please enter a task title');
      return;
    }

    setIsSaving(true);

    const { error } = await createTask({
      title: title.trim(),
      description: description.trim() || null,
      priority,
      category,
      due_date: dueDate?.toISOString() || null,
    });

    setIsSaving(false);

    if (error) {
      showAlert('Error', error.message);
    } else {
      router.back();
    }
  };

  const handleRetry = () => {
    setStep('recording');
    setTranscribedText('');
    setError(null);
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('other');
    setDueDate(null);
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  // Not configured warning
  if (!apiConfigured) {
    return (
      <View style={[styles.container, styles.centered, isDark && styles.containerDark]}>
        <FontAwesome name="exclamation-triangle" size={48} color="#ECC94B" />
        <Text style={[styles.warningTitle, isDark && styles.textDark]}>
          OpenAI Not Configured
        </Text>
        <Text style={[styles.warningText, isDark && styles.textMutedDark]}>
          Voice capture requires an OpenAI API key.{'\n'}
          Add your key to the .env file.
        </Text>
        <TouchableOpacity style={styles.backLink} onPress={() => router.back()}>
          <Text style={styles.backLinkText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Recording step
  if (step === 'recording' || step === 'transcribing' || step === 'parsing') {
    return (
      <View style={[styles.container, styles.centered, isDark && styles.containerDark]}>
        <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
          <FontAwesome name="times" size={24} color={isDark ? '#A0AEC0' : '#718096'} />
        </TouchableOpacity>

        <View style={styles.recordingContent}>
          {step === 'recording' && (
            <>
              <Text style={[styles.instructionText, isDark && styles.textDark]}>
                {status === 'recording' ? 'Listening...' : 'Tap to speak your task'}
              </Text>
              <Text style={[styles.exampleText, isDark && styles.textMutedDark]}>
                Example: "Remind me to pay the electricity bill tomorrow"
              </Text>
            </>
          )}

          {step === 'transcribing' && (
            <>
              <ActivityIndicator size="large" color="#F97316" />
              <Text style={[styles.statusText, isDark && styles.textDark]}>
                Transcribing...
              </Text>
            </>
          )}

          {step === 'parsing' && (
            <>
              <ActivityIndicator size="large" color="#F97316" />
              <Text style={[styles.statusText, isDark && styles.textDark]}>
                Understanding your task...
              </Text>
              {transcribedText && (
                <Text style={[styles.transcribedPreview, isDark && styles.textMutedDark]}>
                  "{transcribedText}"
                </Text>
              )}
            </>
          )}

          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}
        </View>

        <VoiceFAB
          status={status}
          duration={duration}
          onPress={handleRecordPress}
          style={styles.voiceFab}
        />
      </View>
    );
  }

  // Preview/Edit step
  return (
    <ScrollView
      style={[styles.container, isDark && styles.containerDark]}
      contentContainerStyle={styles.previewContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <FontAwesome name="times" size={20} color={isDark ? '#F7FAFC' : '#1A202C'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.textDark]}>Review Task</Text>
        <TouchableOpacity onPress={handleRetry} style={styles.headerButton}>
          <FontAwesome name="refresh" size={20} color="#F97316" />
        </TouchableOpacity>
      </View>

      {transcribedText && (
        <View style={[styles.transcribedBox, isDark && styles.cardDark]}>
          <Text style={[styles.transcribedLabel, isDark && styles.textMutedDark]}>
            You said:
          </Text>
          <Text style={[styles.transcribedText, isDark && styles.textDark]}>
            "{transcribedText}"
          </Text>
        </View>
      )}

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDark && styles.textDark]}>Title *</Text>
          <TextInput
            style={[styles.input, isDark && styles.inputDark]}
            placeholder="Task title"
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
            numberOfLines={3}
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
              <TouchableOpacity style={styles.clearButton} onPress={() => setDueDate(null)}>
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

        <TouchableOpacity
          style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <FontAwesome name="check" size={18} color="#FFFFFF" />
              <Text style={styles.saveButtonText}>Save Task</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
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
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    padding: 12,
  },
  recordingContent: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  instructionText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1A202C',
    textAlign: 'center',
    marginBottom: 12,
  },
  exampleText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  statusText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1A202C',
    marginTop: 16,
  },
  transcribedPreview: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    marginTop: 12,
    fontStyle: 'italic',
  },
  errorBox: {
    backgroundColor: '#FED7D7',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  errorText: {
    color: '#C53030',
    fontSize: 14,
    textAlign: 'center',
  },
  voiceFab: {
    position: 'absolute',
    bottom: 60,
  },
  warningTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A202C',
    marginTop: 16,
  },
  warningText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  backLink: {
    marginTop: 24,
    padding: 12,
  },
  backLinkText: {
    color: '#F97316',
    fontSize: 16,
    fontWeight: '600',
  },
  textDark: {
    color: '#F7FAFC',
  },
  textMutedDark: {
    color: '#A0AEC0',
  },
  previewContent: {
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
  headerButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
  },
  transcribedBox: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F97316',
  },
  cardDark: {
    backgroundColor: '#2D3748',
  },
  transcribedLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 4,
  },
  transcribedText: {
    fontSize: 16,
    color: '#1A202C',
    fontStyle: 'italic',
  },
  form: {
    padding: 16,
    gap: 20,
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
    minHeight: 80,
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
  clearButton: {
    padding: 12,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F97316',
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 16,
    gap: 8,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
