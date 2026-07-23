import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import companyAPI from '@/entities/company/api/companyAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

import type { CompanyRegisterForm } from './CompanyRegisterFormSchema';

const useRegisterCompany = (setError: UseFormSetError<CompanyRegisterForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (companyName: string) => {
      const token = tokenStorage.get()
      
      const response = await companyAPI.register(
        { name: companyName },
        token,
      );
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: () => {
      navigate('/employer');
    },

    onError: () =>
      setError('root.companyExist', {
        message: 'у вас уже есть компания с таким именем',
      }),
  });

  const onSubmit = async ({ name }: CompanyRegisterForm) => {
    await mutation.mutateAsync(name);
  };

  return {
    onSubmit,
  };
};

export default useRegisterCompany;
