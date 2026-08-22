import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { type UseFormSetError } from 'react-hook-form';
import { Alert } from 'react-native';

import userAPI from '@/entities/user/api/userAPI';
import useUserStore from '@/entities/user/model/useUserStore';
import tokenStore from '@/shared/lib/tokenStore';

import type { UserRegister } from './types';
import type { UserRegisterForm } from './UserRegisterFormSchema';

const useUserRegister = (setError: UseFormSetError<UserRegisterForm>) => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (registerData: UserRegister) => {
      const response = await userAPI.register(registerData);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: ({ data: { token, user } }) => {
      const isSaved = tokenStore.save(token);

      if (!isSaved) {
        Alert.alert('Не удалось сохранить данные входа.');

        return;
      }

      useUserStore.getState().setUser(user);
      router.replace('/');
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
