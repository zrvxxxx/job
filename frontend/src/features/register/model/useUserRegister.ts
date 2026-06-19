import { useMutation } from '@tanstack/react-query';

import registerAPI from '../api/registerAPI';

import type { RegisterForm } from './RegisterFormSchema';
import { useNavigate } from 'react-router';

const useUserRegister = () => {
  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: async (userData: { name: string, email: string, password: string }) => {
      const response = await registerAPI.registerUser(userData)

      if(!response.success) throw new Error()
    },
    onSuccess: () => navigate('/')
  });

  const onSubmit = ({ name, email, password }: RegisterForm) => {
    mutation.mutate({ name, email, password });
  };

  return {
    onSubmit,
    mutation,
  };
};

export default useUserRegister;
