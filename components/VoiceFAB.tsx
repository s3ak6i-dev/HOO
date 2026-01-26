import { useEffect, useRef } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Animated,
  View,
  Text,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { RecordingStatus, formatDuration } from '@/lib/hooks/useVoiceRecorder';

interface VoiceFABProps {
  status: RecordingStatus;
  duration: number;
  onPress: () => void;
  style?: any;
}

export function VoiceFAB({ status, duration, onPress, style }: VoiceFABProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const isRecording = status === 'recording';
  const isProcessing = status === 'processing';

  useEffect(() => {
    if (isRecording) {
      // Pulse animation while recording
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }
  }, [isRecording]);

  return (
    <View style={[styles.container, style]}>
      {isRecording && (
        <View style={styles.durationBadge}>
          <View style={styles.recordingDot} />
          <Text style={styles.durationText}>{formatDuration(duration)}</Text>
        </View>
      )}

      <Animated.View
        style={[
          styles.pulseRing,
          isRecording && {
            transform: [{ scale: pulseAnim }],
            opacity: pulseAnim.interpolate({
              inputRange: [1, 1.2],
              outputRange: [0.3, 0],
            }),
          },
        ]}
      />

      <TouchableOpacity
        style={[
          styles.fab,
          isRecording && styles.fabRecording,
          isProcessing && styles.fabProcessing,
        ]}
        onPress={onPress}
        activeOpacity={0.8}
        disabled={isProcessing}
      >
        {isProcessing ? (
          <Animated.View style={styles.spinner}>
            <FontAwesome name="spinner" size={24} color="#FFFFFF" />
          </Animated.View>
        ) : (
          <FontAwesome
            name={isRecording ? 'stop' : 'microphone'}
            size={24}
            color="#FFFFFF"
          />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F56565',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 8,
    gap: 6,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  pulseRing: {
    position: 'absolute',
    bottom: 0,
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F56565',
  },
  fab: {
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
  fabRecording: {
    backgroundColor: '#F56565',
  },
  fabProcessing: {
    backgroundColor: '#718096',
  },
  spinner: {
    // Spinner animation would be added via Animated API in a real implementation
  },
});
