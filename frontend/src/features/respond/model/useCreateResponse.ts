import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import responseAPI from '@/entities/response/api/responseAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

const useCreateResponse = (vacancyId: string) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (token: string) => {
      const response = await responseAPI.create(vacancyId, token);
      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },

    onError: (error: any) => {
      if (
        error.message === 'Неверный токен авторизации' ||
        error.message === 'Срок действия токена истек'
      ) {
        navigate('/user/login');
      }
    },
  });

  const onClick = async () => {
    const token = tokenStorage.get();
    if (!token) {
      navigate('/user/login');
      return;
    }

    await mutation.mutateAsync(token);
  };

  return {
    onClick,
  };
};

export default useCreateResponse;
