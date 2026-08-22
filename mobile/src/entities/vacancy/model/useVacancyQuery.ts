import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';

import vacancyAPI from '../api/vacancyAPI';

const getVacancyAndCompanyData = async (vacancyId: string | undefined) => {
  const response = await vacancyAPI.getWithCompany(vacancyId);
  return response.data ?? null;
};

const useVacancyQuery = () => {
  const { id: vacancyId } = useLocalSearchParams();

  return useQuery({
    queryKey: ['vacancy', vacancyId],
    queryFn: async () => await getVacancyAndCompanyData(vacancyId as string),
  });
};

export default useVacancyQuery;
