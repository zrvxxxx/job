import { useMutation } from '@tanstack/react-query';
import { type UseFormSetError } from 'react-hook-form';

import userAPI from '@/entities/user/api/userAPI';
import useUserStore from '@/entities/user/model/useUserStore';

import type { UserRegister } from './types';
import type { UserRegisterForm } from './UserRegisterFormSchema';

const useUserRegister = (setError: UseFormSetError<UserRegisterForm>) => {
  const mutation = useMutation({
    mutationFn: async (registerData: UserRegister) => {
      const response = await userAPI.register(registerData);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: ({ data: { user } }) => {
      useUserStore.getState().setUser(user);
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
