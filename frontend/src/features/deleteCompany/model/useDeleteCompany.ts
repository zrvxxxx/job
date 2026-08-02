import { useMutation } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router';

import companyAPI from '@/entities/company/api/companyAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

const useDeleteCompany = () => {
  const { id: companyId } = useParams();

  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (token: string) => {
      const response = await companyAPI.delete(companyId, token);
      if (!response.success) {
        throw new Error(response.message);
      }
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

export default useDeleteCompany
