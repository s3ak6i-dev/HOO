import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import 'react-native-reanimated';

import { useAuthStore } from '@/lib/stores/auth';
import { useNotificationStore } from '@/lib/stores/notifications';
import { useThemeStore } from '@/lib/stores/theme';
import { useRecurringStore } from '@/lib/stores/recurring';
import { Colors } from '@/constants/Colors';
import { NotificationData } from '@/lib/services/notifications';

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  const initialize = useAuthStore((state) => state.initialize);
  const isInitialized = useAuthStore((state) => state.isInitialized);

  // Initialize auth on app start
  useEffect(() => {
    initialize();
  }, [initialize]);

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded && isInitialized) {
      SplashScreen.hideAsync();
    }
  }, [loaded, isInitialized]);

  if (!loaded || !isInitialized) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const segments = useSegments();
  const router = useRouter();
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  const session = useAuthStore((state) => state.session);
  const profile = useAuthStore((state) => state.profile);
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const initializeBriefings = useNotificationStore((state) => state.initializeBriefings);
  const generateAllPendingInstances = useRecurringStore((state) => state.generateAllPendingInstances);
  const { getEffectiveTheme } = useThemeStore();
  const colorScheme = getEffectiveTheme();

  // Handle protected routes
  useEffect(() => {
    if (!isInitialized) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      // Redirect to sign-in if not authenticated
      router.replace('/(auth)/sign-in');
    } else if (session && inAuthGroup) {
      // Redirect to home if authenticated and trying to access auth screens
      router.replace('/(tabs)');
    }
  }, [session, segments, isInitialized]);

  // Initialize briefings when user is authenticated
  useEffect(() => {
    if (session) {
      initializeBriefings();
    }
  }, [session]);

  // Generate recurring instances on app start (client-side fallback)
  useEffect(() => {
    if (session && profile?.household_id) {
      // Generate pending instances in background
      generateAllPendingInstances().then(({ created, error }) => {
        if (created > 0) {
          console.log(`Generated ${created} recurring task instances`);
        }
        if (error) {
          console.error('Error generating recurring instances:', error);
        }
      });
    }
  }, [session, profile?.household_id]);

  // Handle notification responses (when user taps notification)
  useEffect(() => {
    // Listen for notifications received while app is foregrounded
    notificationListener.current = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notification received:', notification);
      }
    );

    // Listen for user interaction with notifications
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data as NotificationData;
        console.log('Notification tapped:', data);

        if (!data?.type) return;

        switch (data.type) {
          case 'task_reminder':
          case 'task_assigned':
          case 'task_completed_by_partner':
            if (data.taskId) {
              router.push(`/task/${data.taskId}` as any);
            }
            break;
          case 'morning_briefing':
            router.push('/briefing/morning');
            break;
          case 'evening_handoff':
            router.push('/briefing/evening');
            break;
        }
      }
    );

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  // Custom theme with HOO Warm Tech palette
  const HooLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: Colors.light.primary,        // Terracotta
      background: Colors.light.background,  // Warm White
      card: Colors.light.card,              // White
      text: Colors.light.text,              // Brown Black
      border: Colors.light.border,          // Warm Gray
      notification: Colors.light.primary,   // Terracotta
    },
  };

  const HooDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: Colors.dark.primary,         // Terracotta
      background: Colors.dark.background,   // Dark Brown
      card: Colors.dark.card,               // Dark Surface
      text: Colors.dark.text,               // Warm White
      border: Colors.dark.border,           // Dark Border
      notification: Colors.dark.primary,    // Terracotta
    },
  };

  return (
    <ThemeProvider value={colorScheme === 'dark' ? HooDarkTheme : HooLightTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        <Stack.Screen name="briefing/morning" options={{ presentation: 'modal' }} />
        <Stack.Screen name="briefing/evening" options={{ presentation: 'modal' }} />
        <Stack.Screen name="settings/notifications" options={{ headerShown: true }} />
      </Stack>
    </ThemeProvider>
  );
}
