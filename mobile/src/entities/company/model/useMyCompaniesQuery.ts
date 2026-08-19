import { useQuery } from '@tanstack/react-query';

import tokenStore from '@/shared/lib/tokenStore';

import companyAPI from '../api/companyAPI';

import type { Company } from './types';

const getMyCompanies = async (token: Promise<string | null>): Promise<Company[]> => {
  const response = await companyAPI.getMy(await token);
  return response.data ?? null;
};

const useMyCompaniesQuery = () => {
  const token = tokenStore.get();

  return useQuery({
    queryKey: ['my-companies'],
    queryFn: () => getMyCompanies(token),
  });
};

export default useMyCompaniesQuery;
