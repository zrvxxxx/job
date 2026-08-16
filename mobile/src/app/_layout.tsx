import { Ionicons } from '@expo/vector-icons';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { Pressable } from 'react-native';

import { queryClient } from '@/shared/api/queryClient';

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          headerRight: () => (
            <Pressable>
              <Ionicons name="menu" size={28} />
            </Pressable>
          ),
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'JOB',
          }}
        />

        <Stack.Screen
          name="vacancy/[id]"
          options={{
            title: 'Вакансия',
          }}
        />
      </Stack>
    </QueryClientProvider>
  );
}
