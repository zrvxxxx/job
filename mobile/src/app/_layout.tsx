import { Stack } from 'expo-router';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerRight: () => (
          <Pressable onPress={() => console.log('menu')}>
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
  );
}
