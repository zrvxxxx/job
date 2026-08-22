import { focusManager, QueryClientProvider } from '@tanstack/react-query';
import { Stack, useNavigationContainerRef } from 'expo-router';
import { preventAutoHideAsync, hideAsync } from 'expo-splash-screen';
import { useEffect } from 'react';
import { AppState, AppStateStatus, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import initAuth from '@/entities/user/model/initAuth';
import { queryClient } from '@/shared/api/queryClient';

preventAutoHideAsync();

export default function RootLayout() {
  const navigationRef = useNavigationContainerRef();
  
  useEffect(() => {
    const init = async () => {
      try {
        await initAuth();
      } finally {
        hideAsync();
      }
    };

    init();
  }, []);
  
  useEffect(() => {
    if (!navigationRef) {
      return
    }

    const unsubscribeNavigation = navigationRef.addListener('state', () => {
      focusManager.setFocused(false);
      focusManager.setFocused(true);
    });

    const unsubscribeAppState = AppState.addEventListener('change', (status: AppStateStatus) => {
      if (Platform.OS !== 'web') {
        focusManager.setFocused(status === 'active');
      }
    });

    return () => {
      unsubscribeNavigation();
      unsubscribeAppState.remove();
    };
  }, [navigationRef]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <Stack>
            <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
            <Stack.Screen name="vacancy/[id]" options={{ title: 'Вакансия' }} />
            <Stack.Screen name="company/[id]" options={{ title: 'Компания' }} />
            <Stack.Screen name="vacancy/VacancyCreate" options={{ title: 'Создание вакансии' }} />
            <Stack.Screen name="company/CompanyRegister" options={{ title: 'Регистрация компании' }} />
            <Stack.Screen name="vacancy/settings/[id]" options={{ title: 'Настройки вакансии' }} />
            <Stack.Screen name="company/settings/[id]" options={{ title: 'Настройки компании' }} />
          </Stack>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
