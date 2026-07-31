import { useQuery } from '@tanstack/react-query';

import tokenStorage from '@/shared/lib/tokenStorage';

import companyAPI from '../api/companyAPI';

const getMyCompanies = async (token: string): Promise<{ id: string; name: string }[]> => {
  const response = await companyAPI.getMy(token);
  return response.data ?? null;
};

const useMyCompaniesQuery = () => {
  const token = tokenStorage.get();

  return useQuery({
    queryKey: ['my-companies'],
    queryFn: () => getMyCompanies(token),
  });
};

export default useMyCompaniesQuery;
