import * as FileSystem from 'expo-file-system';
import Constants from 'expo-constants';
import { isOpenAIConfigured } from '../openai';

export interface TranscriptionResult {
  text: string;
  error: string | null;
}

// Get API key from config
const getApiKey = () => {
  return Constants.expoConfig?.extra?.openaiApiKey || process.env.EXPO_PUBLIC_OPENAI_API_KEY || '';
};

/**
 * Transcribe audio file using OpenAI Whisper API
 * Supports Indian English and common Indian languages
 */
export async function transcribeAudio(audioUri: string): Promise<TranscriptionResult> {
  const apiKey = getApiKey();

  if (!isOpenAIConfigured() || !apiKey) {
    return {
      text: '',
      error: 'OpenAI API key not configured. Please add your key to .env',
    };
  }

  console.log('Transcribing audio from:', audioUri);

  try {
    // Get the file extension from the URI
    const extension = audioUri.split('.').pop() || 'm4a';
    const mimeType = getMimeType(extension);

    console.log('Audio file extension:', extension, 'MIME type:', mimeType);

    // Create form data with the audio file
    const formData = new FormData();

    // Create a file-like object for React Native
    const file = {
      uri: audioUri,
      type: mimeType,
      name: `recording.${extension}`,
    } as any;

    formData.append('file', file);
    formData.append('model', 'whisper-1');
    formData.append('language', 'en'); // English, will also work for Indian English
    formData.append('response_format', 'json');

    console.log('Sending to OpenAI Whisper API...');

    // Make the API request
    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
      body: formData,
    });

    console.log('API response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();

    // Delete the audio file after transcription (privacy)
    try {
      await FileSystem.deleteAsync(audioUri, { idempotent: true });
    } catch (deleteError) {
      console.warn('Failed to delete audio file:', deleteError);
    }

    return {
      text: data.text || '',
      error: null,
    };
  } catch (err) {
    console.error('Transcription error:', err);
    return {
      text: '',
      error: err instanceof Error ? err.message : 'Failed to transcribe audio',
    };
  }
}

function getMimeType(extension: string): string {
  const mimeTypes: Record<string, string> = {
    m4a: 'audio/m4a',
    mp3: 'audio/mpeg',
    mp4: 'audio/mp4',
    mpeg: 'audio/mpeg',
    mpga: 'audio/mpeg',
    wav: 'audio/wav',
    webm: 'audio/webm',
  };
  return mimeTypes[extension.toLowerCase()] || 'audio/m4a';
}
