import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';

import companyAPI from '../api/companyAPI';

const getCompany = async (companyId: string) => {
  const response = await companyAPI.get(companyId);
  return response.data ?? null;
};

const useCompany = () => {
  const { id: companyId } = useParams();

  return useQuery({
    queryKey: ['company', companyId],
    queryFn: () => getCompany(companyId as string),
  });
};

export default useCompany;
