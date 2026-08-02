import { useMutation } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router';

import vacancyAPI from '@/entities/vacancy/api/vacancyAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

const useDeleteVacancy = () => {
  const { id: vacancyId } = useParams();

  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (token: string) => {
      const response = await vacancyAPI.delete(vacancyId, token);
      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },

    onSuccess: () => navigate('/employer'),
    
    onError: ({ message }: { message: string }) => {
      if (
        message === 'Срок действия токена истек' ||
        message === 'Неверный токен авторизации'
      ) {
        navigate('/user/login')
      }
    }
  });

  const onClick = async () => {
    const token = tokenStorage.get();
    if (!token) {
      navigate('/user/login');
    }

    await mutation.mutateAsync(token);
  };

  return {
    onClick,
  };
};

export default useDeleteVacancy;
