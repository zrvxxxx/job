import { useQuery } from '@tanstack/react-query';

import companyAPI from '../api/companyAPI';

const getMyCompanies = async (token: string) => {
  const response = await companyAPI.getMy(token);
  return response.data?.companies ?? null;
};

const useMyCompanyQuery = (token: string) => {
  return useQuery({
    queryKey: ['my-companies'],
    queryFn: () => getMyCompanies(token),
  });
};

export default useMyCompanyQuery;
