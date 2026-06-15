import { useMutation } from '@tanstack/react-query';

import registerAPI from '../api/registerAPI';

import type { RegisterForm } from './RegisterFormSchema';

const useUserRegister = () => {
  const mutation = useMutation({
    mutationFn: registerAPI.registerUser,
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
