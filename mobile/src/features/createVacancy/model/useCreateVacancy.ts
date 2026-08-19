import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useRouter } from 'expo-router';

import tokenStore from '@/shared/lib/tokenStore';

import createVacancyAPI from '../api/createVacancyAPI';

import type { VacancyCreateForm } from './VacancyCreateFormSchema';

const useCreateVacancy = (setError: UseFormSetError<VacancyCreateForm>) => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async ({
      VacancyCreateFormData,
      token,
    }: {
      VacancyCreateFormData: VacancyCreateForm;
      token: string;
    }) => {
      const response = await createVacancyAPI.create(VacancyCreateFormData, token);
      if (!response.success) {
        throw new Error();
      }

      return response;
    },

    onSuccess: () => {
      router.replace('/EmployerDashboard');
    },

    onError: () =>
      setError('root.vacancyExist', {
        message: 'у вас уже есть такая вакансия',
      }),
  });

  const onSubmit = async (VacancyCreateFormData: VacancyCreateForm) => {
    const token = await tokenStore.get();
    if (!token) {
      router.replace('/(drawer)/UserLogin');
      return;
    }

    await mutation.mutateAsync({ VacancyCreateFormData, token });
  };

  return {
    onSubmit,
  };
};

export default useCreateVacancy;
