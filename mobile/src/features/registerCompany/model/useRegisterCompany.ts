import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useRouter } from 'expo-router';

import companyAPI from '@/entities/company/api/companyAPI';
import tokenStore from '@/shared/lib/tokenStore';

import type { CompanyRegisterForm } from './CompanyRegisterFormSchema';

const useRegisterCompany = (setError: UseFormSetError<CompanyRegisterForm>) => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async ({
      companyInfo,
      token,
    }: {
      companyInfo: CompanyRegisterForm;
      token: string;
    }) => {
      const response = await companyAPI.register(companyInfo, token);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: () => {
      router.replace('/(drawer)/EmployerDashboard');
    },

    onError: () =>
      setError('root.companyExist', {
        message: 'у вас уже есть компания с таким именем',
      }),
  });

  const onSubmit = async (companyInfo: CompanyRegisterForm) => {
    const token = await tokenStore.get();
    if (!token) {
      router.replace('/(drawer)/EmployerDashboard');
      return;
    }

    await mutation.mutateAsync({ companyInfo, token });
  };

  return {
    onSubmit,
  };
};

export default useRegisterCompany;
