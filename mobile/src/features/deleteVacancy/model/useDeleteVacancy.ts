import { useMutation } from '@tanstack/react-query';
import { useRouter, useLocalSearchParams } from 'expo-router';

import vacancyAPI from '@/entities/vacancy/api/vacancyAPI';
import tokenStore from '@/shared/lib/tokenStore';

const useDeleteVacancy = () => {
  const { id: vacancyId } = useLocalSearchParams();

  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (token: string) => {
      const response = await vacancyAPI.delete(vacancyId as string, token);
      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },

    onSuccess: () => router.replace('/(drawer)/EmployerDashboard'),

    onError: ({ message }: { message: string }) => {
      if (message === 'Срок действия токена истек' || message === 'Неверный токен авторизации') {
        router.replace('/(drawer)/UserLogin')
      }
    },
  });

  const onPress = async () => {
    const token = await tokenStore.get();
    if (!token) {
      router.replace('/(drawer)/UserLogin')
      return;
    }

    await mutation.mutateAsync(token);
  };

  return {
    onPress,
  };
};

export default useDeleteVacancy;
