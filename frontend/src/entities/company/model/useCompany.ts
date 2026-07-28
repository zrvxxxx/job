import { useQuery } from '@tanstack/react-query';

import companyAPI from '../api/companyAPI';

const getCompany = async (companyId: string) => {
  const response = await companyAPI.get(companyId);
  return response.data ?? null;
};

const useCompany = (companyId: string) => {
  return useQuery({
    queryKey: ['company', companyId],
    queryFn: () => getCompany(companyId),
  });
};

export default useCompany;
