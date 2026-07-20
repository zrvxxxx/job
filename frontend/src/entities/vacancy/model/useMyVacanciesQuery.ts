import { useQuery } from '@tanstack/react-query';

import vacancyAPI from '../api/vacancyAPI';

const getMyVacancies = async (token: string) => {
  const response = await vacancyAPI.getMy(token);
  return response.data?.vacancies ?? null;
};

const useMyVacanciesQuery = (token: string) => {
  return useQuery({
    queryKey: ['my-vacancies'],
    queryFn: () => getMyVacancies(token),
  });
};

export default useMyVacanciesQuery;
