import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { preventAutoHideAsync, hideAsync } from 'expo-splash-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import initAuth from '@/entities/user/model/initAuth';
import { queryClient } from '@/shared/api/queryClient';

preventAutoHideAsync();

export default function RootLayout() {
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
          </Stack>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
