import { useInfiniteQuery } from '@tanstack/react-query';

import vacancyAPI from '../api/vacancyAPI';

const getVacancies = async ({ pageParam = 0 }) => {
  const response = await vacancyAPI.get({
    limit: 20,
    offset: pageParam,
  });

  if (!response.success) {
    throw new Error();
  }

  return response.data.vacancies;
};

const useVacanciesQuery = () =>
  useInfiniteQuery({
    queryKey: ['vacancies'],
    queryFn: getVacancies,
    initialPageParam: 0,

    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < 20) {
        return undefined;
      }
      return pages.length * 20;
    },
  });

export default useVacanciesQuery;
