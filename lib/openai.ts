import OpenAI from 'openai';
import Constants from 'expo-constants';

// Get API key from Expo constants (loaded from .env via expo)
const getApiKey = () => {
  // Try expo-constants first (for Expo Go and dev builds)
  const expoKey = Constants.expoConfig?.extra?.openaiApiKey;
  if (expoKey && expoKey !== 'your_openai_api_key_here') {
    return expoKey;
  }

  // Fallback to process.env (for web/bundled builds)
  const envKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
  if (envKey && envKey !== 'your_openai_api_key_here') {
    return envKey;
  }

  return null;
};

const apiKey = getApiKey();

if (!apiKey) {
  console.warn(
    'OpenAI API key not configured. Voice features will not work. ' +
    'Add your key to .env as EXPO_PUBLIC_OPENAI_API_KEY'
  );
}

export const openai = new OpenAI({
  apiKey: apiKey || '',
  dangerouslyAllowBrowser: true, // Required for React Native / Expo
});

export const isOpenAIConfigured = () => {
  return !!getApiKey();
};
