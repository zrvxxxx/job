import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';

import vacancyAPI from '../api/vacancyAPI';

const getVacancyAndCompanyData = async (vacancyId: string | undefined) => {
  const response = await vacancyAPI.getWithCompany(vacancyId);

  return response.data ?? null;
};

const useVacancyQuery = () => {
  const { id: vacancyId } = useParams();

  return useQuery({
    queryKey: ['vacancy', vacancyId],
    queryFn: async () => await getVacancyAndCompanyData(vacancyId),
  });
};

export default useVacancyQuery;
