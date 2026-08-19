import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';

import companyAPI from '../api/companyAPI';

const getCompany = async (companyId: string) => {
  const response = await companyAPI.get(companyId);
  return response.data ?? null;
};

const useCompany = () => {
  const { id: companyId } = useLocalSearchParams();

  return useQuery({
    queryKey: ['company', companyId],
    queryFn: () => getCompany(companyId as string),
  });
};

export default useCompany;
