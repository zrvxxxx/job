import { useQuery } from '@tanstack/react-query';

import tokenStorage from '@/shared/lib/tokenStorage';

import vacancyAPI from '../api/vacancyAPI';

const getMyVacancies = async (token: string | null) => {
  const response = await vacancyAPI.getMy(token);
  return response.data ?? null;
};

const useMyVacanciesQuery = () => {
  const token = tokenStorage.get();

  return useQuery({
    queryKey: ['my-vacancies'],
    queryFn: () => getMyVacancies(token),
  });
};

export default useMyVacanciesQuery;
