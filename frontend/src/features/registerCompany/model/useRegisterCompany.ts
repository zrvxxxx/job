import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import registerCompanyAPI from '../api/registerCompanyAPI';

import type { CompanyRegisterForm } from './CompanyRegisterFormSchema';
import type { CompanyRegister } from './types';


const useRegisterCompany = (setError: UseFormSetError<CompanyRegisterForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (registerData: CompanyRegister) => {
      const response = await registerCompanyAPI.register(registerData);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: ({ data }) => {
      console.log(data);
      navigate('/');
    },

    onError: () =>
      setError('root.companyExist', {
        message: 'компания с такой почтой уже существует',
      }),
  });

  const onSubmit = async ({ name, email, password }: CompanyRegisterForm) => {
    await mutation.mutateAsync({ name, email, password });
  };

  return {
    onSubmit,
  };
};

export default useRegisterCompany;
