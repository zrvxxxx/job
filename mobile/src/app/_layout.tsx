import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Job Board',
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