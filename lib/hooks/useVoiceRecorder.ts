import { useState, useRef, useEffect, useCallback } from 'react';
import { useAudioRecorder, AudioModule, RecordingPresets } from 'expo-audio';

export type RecordingStatus = 'idle' | 'recording' | 'processing' | 'error';

interface UseVoiceRecorderReturn {
  status: RecordingStatus;
  duration: number;
  error: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<string | null>;
  cancelRecording: () => Promise<void>;
}

export function useVoiceRecorder(): UseVoiceRecorderReturn {
  const [status, setStatus] = useState<RecordingStatus>('idle');
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Use the expo-audio hook for recording
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const durationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isRecordingRef = useRef(false);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
    };
  }, []);

  const requestPermissions = async (): Promise<boolean> => {
    try {
      const permissionStatus = await AudioModule.requestRecordingPermissionsAsync();
      console.log('Permission status:', permissionStatus);
      return permissionStatus.granted;
    } catch (err) {
      console.error('Error requesting audio permissions:', err);
      return false;
    }
  };

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      console.log('startRecording: checking permissions...');

      // Check permissions
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        setError('Microphone permission denied');
        setStatus('error');
        return;
      }

      console.log('startRecording: preparing to record...');

      // IMPORTANT: Must call prepareToRecordAsync before record
      await audioRecorder.prepareToRecordAsync();

      console.log('startRecording: starting record...');
      audioRecorder.record();

      isRecordingRef.current = true;
      setStatus('recording');
      setDuration(0);

      // Start duration timer
      durationIntervalRef.current = setInterval(() => {
        setDuration((d) => d + 1);
      }, 1000);

      console.log('startRecording: recording started successfully');
    } catch (err) {
      console.error('Error starting recording:', err);
      setError('Failed to start recording: ' + (err instanceof Error ? err.message : String(err)));
      setStatus('error');
    }
  }, [audioRecorder]);

  const stopRecording = useCallback(async (): Promise<string | null> => {
    try {
      console.log('stopRecording: called');
      console.log('stopRecording: isRecording =', isRecordingRef.current);

      // Stop duration timer
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
        durationIntervalRef.current = null;
      }

      if (!isRecordingRef.current) {
        console.error('stopRecording: Not currently recording');
        setStatus('idle');
        return null;
      }

      setStatus('processing');

      console.log('stopRecording: stopping recording...');
      await audioRecorder.stop();

      isRecordingRef.current = false;

      // Small delay to ensure file is written
      await new Promise(resolve => setTimeout(resolve, 100));

      const uri = audioRecorder.uri;
      console.log('stopRecording: uri =', uri);

      if (!uri) {
        console.error('stopRecording: No URI returned from recorder');
        setError('No audio recorded');
        setStatus('error');
        return null;
      }

      setStatus('idle');
      setDuration(0);

      return uri;
    } catch (err) {
      console.error('stopRecording: Error:', err);
      setError('Failed to stop recording: ' + (err instanceof Error ? err.message : String(err)));
      setStatus('error');
      isRecordingRef.current = false;
      return null;
    }
  }, [audioRecorder]);

  const cancelRecording = useCallback(async () => {
    try {
      // Stop duration timer
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
        durationIntervalRef.current = null;
      }

      if (isRecordingRef.current) {
        try {
          await audioRecorder.stop();
        } catch (e) {
          // Ignore stop errors during cancel
        }
        isRecordingRef.current = false;
      }

      setStatus('idle');
      setDuration(0);
      setError(null);
    } catch (err) {
      console.error('Error canceling recording:', err);
    }
  }, [audioRecorder]);

  return {
    status,
    duration,
    error,
    startRecording,
    stopRecording,
    cancelRecording,
  };
}

// Format duration as mm:ss
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
