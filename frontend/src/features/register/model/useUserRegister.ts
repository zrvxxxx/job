import { useMutation } from '@tanstack/react-query';
import { type UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import registerAPI from '../api/registerAPI';

import type { RegisterForm } from './RegisterFormSchema';
import type { RegisterUserData } from './types';
import tokenStorage from '@/shared/lib/local-storage';

const useUserRegister = (setError: UseFormSetError<RegisterForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (data: RegisterUserData) => {
      const response = await registerAPI.registerUser(data);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: (data) => {
      const isSaved = tokenStorage.saveToken(data.token)

      if(!isSaved) {
        alert('Не удалось сохранить данные входа.')

        return
      }

      navigate('/')
    },

    onError: () =>
      setError('root.userExist', {
        message: 'пользователь с таким именем или почтой уже существует',
      }),
  });

  const onSubmit = ({ name, email, password }: RegisterForm) => {
    return Promise.resolve(mutation.mutate({ name, email, password }))
  };

  return {
    onSubmit,
    mutation,
  };
};

export default useUserRegister;
