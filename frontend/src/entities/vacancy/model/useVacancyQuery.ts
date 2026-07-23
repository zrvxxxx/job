import { useQuery } from '@tanstack/react-query';

import vacancyAPI from '../api/vacancyAPI';

const getVacancyAndCompanyData = async (vacancyId: string) => {
  const response = await vacancyAPI.getWithCompany(vacancyId);

  return response.data ?? null;
};

const useVacancyQuery = (vacancyId: string) => {
  return useQuery({
    queryKey: ['vacancy', vacancyId],
    queryFn: async () => await getVacancyAndCompanyData(vacancyId),
  });
};

export default useVacancyQuery;
