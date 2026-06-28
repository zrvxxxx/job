import { useMutation } from '@tanstack/react-query';
import { type UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';
import tokenStorage from '@/shared/lib/token-storage';

import registerAPI from '../api/registerAPI';

import type { RegisterForm } from './RegisterFormSchema';
import type { RegisterCredentials } from './types';

const useUserRegister = (setError: UseFormSetError<RegisterForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (registerCredentials: RegisterCredentials) => {
      const response = await registerAPI.registerUser(registerCredentials);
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

    onError: () =>
      setError('root.userExist', {
        message: 'пользователь с таким именем или почтой уже существует',
      }),
  });

  const onSubmit = async ({ name, email, password }: RegisterForm) => {
    await mutation.mutateAsync({ name, email, password });
  };

  return {
    onSubmit,
  };
};

export default useUserRegister;
