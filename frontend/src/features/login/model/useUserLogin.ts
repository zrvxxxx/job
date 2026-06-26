import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import tokenStorage from '@/shared/lib/token-storage';

import loginAPI from '../api/loginAPI';

import type { LoginForm } from './LoginFormSchema';
import type { LoginCredentials } from './types';

const useUserLogin = (setError: UseFormSetError<LoginForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (loginCredentials: LoginCredentials) => {
      const response = await loginAPI.login(loginCredentials);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: (response) => {
      const isSaved = tokenStorage.save(response.data.token);

      if (!isSaved) {
        alert('Не удалось сохранить данные входа.');

        return;
      }

      navigate('/');
    },

    onError: () => {
      setError('root.auth', {
        message: 'Неверный логин или пароль',
      });
    },
  });

  const onSubmit = async (loginCredentials: LoginForm) => {
    await mutation.mutateAsync(loginCredentials);
  };

  return {
    onSubmit,
  };
};

export default useUserLogin;
