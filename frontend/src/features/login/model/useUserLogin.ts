import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import loginAPI from '../api/loginAPI';

import type { LoginForm } from './LoginFormSchema';
import type { LoginUserData } from './types';


const useUserLogin = (setError: UseFormSetError<LoginForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (loginData: LoginUserData) => {
      const response = await loginAPI.login(loginData);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: () => navigate('/'),

    onError: () => {
      setError('root.auth', {
        message: 'Неверный логин или пароль',
      });
    },
  });

  const onSubmit = (loginFormData: LoginForm) => {
    mutation.mutate(loginFormData);
  };

  return {
    onSubmit,
  };
};

export default useUserLogin;
