import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import Toast from 'react-native-toast-message';

import { useColorScheme } from '@/components/useColorScheme';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="tenant/[id]" options={{ title: "Tenant Details" }} />
        <Stack.Screen name="tenant/add" options={{ title: "Add Tenant" }} />
        <Stack.Screen name="tenant/edit/[id]" options={{ title: "Edit Tenant" }} />
        <Stack.Screen name="expense/add" options={{ title: "Add Expense" }} />
        <Stack.Screen name="expense/[id]" options={{ title: "Expense Details" }} />
        <Stack.Screen name="contact/add" options={{ title: "Add Contact" }} />
        <Stack.Screen name="contact/edit/[id]" options={{ title: "Edit Contact" }} />
        <Stack.Screen name="reminder/[id]" options={{ title: "Reminder Letter" }} />
      </Stack>
      <Toast />
    </ThemeProvider>
  );
}
