import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import type { UseFormSetError } from 'react-hook-form';

import userAPI from '@/entities/user/api/userAPI';
import useUserStore from '@/entities/user/model/useUserStore';
import tokenStore from '@/shared/lib/tokenStore';

import type { LoginCredentials } from './types';
import type { UserLoginForm } from './UserLoginFormSchema';

const useUserLogin = (setError: UseFormSetError<UserLoginForm>) => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (loginCredentials: LoginCredentials) => {
      const response = await userAPI.login(loginCredentials);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: ({ data: { token, user } }) => {
      const isSaved = tokenStore.save(token);

      if (!isSaved) {
        alert('Не удалось сохранить данные входа.');

        return;
      }

      useUserStore.getState().setUser(user);
      router.replace('/');
    },

    onError: () => {
      setError('root.auth', {
        message: 'Неверный логин или пароль',
      });
    },
  });

  const onSubmit = async (loginCredentials: UserLoginForm) => {
    await mutation.mutateAsync(loginCredentials);
  };

  return {
    onSubmit,
  };
};

export default useUserLogin;
