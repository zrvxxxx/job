import { useQuery } from '@tanstack/react-query';

import tokenStore from '@/shared/lib/tokenStore';

import vacancyAPI from '../api/vacancyAPI';

const getMyVacancies = async (token: Promise<string | null>) => {
  const response = await vacancyAPI.getMy(await token);
  return response.data ?? null;
};

const useMyVacanciesQuery = () => {
  const token = tokenStore.get();

  return useQuery({
    queryKey: ['my-vacancies'],
    queryFn: () => getMyVacancies(token),
  });
};

export default useMyVacanciesQuery;
