import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';
import tokenStorage from '@/shared/lib/tokenStorage';

import loginUserAPI from '../api/loginUserAPI';

import type { LoginCredentials } from './types';
import type { UserLoginForm } from './UserLoginFormSchema';

const useUserLogin = (setError: UseFormSetError<UserLoginForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (loginCredentials: LoginCredentials) => {
      const response = await loginUserAPI.login(loginCredentials);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: ({ data: { token, user } }) => {
      const isSaved = tokenStorage.save(token);

      if (!isSaved) {
        alert('Не удалось сохранить данные входа.');

        return;
      }

      useUserStore.getState().setUser(user);
      navigate('/');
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
