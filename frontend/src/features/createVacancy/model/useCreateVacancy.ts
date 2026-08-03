import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useNavigate } from 'react-router';

import tokenStorage from '@/shared/lib/tokenStorage';

import createVacancyAPI from '../api/createVacancyAPI';

import type { VacancyCreateForm } from './VacancyCreateFormSchema';

const useCreateVacancy = (setError: UseFormSetError<VacancyCreateForm>) => {
  const navigate = useNavigate();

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
      navigate('/employer');
    },

    onError: () =>
      setError('root.vacancyExist', {
        message: 'у вас уже есть такая вакансия',
      }),
  });

  const onSubmit = async (VacancyCreateFormData: VacancyCreateForm) => {
    const token = tokenStorage.get();
    if (!token) {
      navigate('/user/login');
      return;
    }

    await mutation.mutateAsync({ VacancyCreateFormData, token });
  };

  return {
    onSubmit,
  };
};

export default useCreateVacancy;
