import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import companyAPI from '@/entities/company/api/companyAPI';
import tokenStorage from '@/shared/lib/tokenStorage';

import type { CompanyRegisterForm } from './CompanyRegisterFormSchema';

const useRegisterCompany = (setError: UseFormSetError<CompanyRegisterForm>) => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (companyInfo: CompanyRegisterForm) => {
      const response = await companyAPI.register(companyInfo, token);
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
  
  const token = tokenStorage.get();
  if (!token) {
    navigate('/user/login')
    return
  }

  const onSubmit = async (formInfo: CompanyRegisterForm) => {
    await mutation.mutateAsync(formInfo);
  };

  return {
    onSubmit,
  };
};

export default useRegisterCompany;
