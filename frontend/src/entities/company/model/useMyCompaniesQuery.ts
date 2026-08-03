import { useQuery } from '@tanstack/react-query';

import tokenStorage from '@/shared/lib/tokenStorage';

import companyAPI from '../api/companyAPI';

import type { Company } from './types';

const getMyCompanies = async (token: string | null): Promise<Company[]> => {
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
