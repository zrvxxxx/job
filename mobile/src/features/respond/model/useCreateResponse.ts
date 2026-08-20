import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import responseAPI from '@/entities/response/api/responseAPI';
import { queryClient } from '@/shared/api/queryClient';
import tokenStore from '@/shared/lib/tokenStore';

const useCreateResponse = (vacancyId: string) => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (token: string) => {
      const response = await responseAPI.create(vacancyId, token);
      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },

    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['responses'] }),

    onError: (error: any) => {
      if (
        error.message === 'Неверный токен авторизации' ||
        error.message === 'Срок действия токена истек'
      ) {
        router.replace('/(drawer)/UserLogin');
      }
    },
  });

  const onClick = async () => {
    const token = await tokenStore.get();
    if (!token) {
      router.replace('/(drawer)/UserLogin');
      return;
    }

    await mutation.mutateAsync(token);
  };

  return {
    onClick,
  };
};

export default useCreateResponse;
