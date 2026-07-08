import { useMutation } from '@tanstack/react-query';
import { type UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';
import tokenStorage from '@/shared/lib/tokenStorage';

import registerUserAPI from '../api/registerUserAPI';

import type { UserRegister } from './types';
import type { UserRegisterForm } from './UserRegisterFormSchema';

const useUserRegister = (setError: UseFormSetError<UserRegisterForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (registerData: UserRegister) => {
      const response = await registerUserAPI.register(registerData);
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

  const onSubmit = async ({ name, email, password }: UserRegisterForm) => {
    await mutation.mutateAsync({ name, email, password });
  };

  return {
    onSubmit,
  };
};

export default useUserRegister;
