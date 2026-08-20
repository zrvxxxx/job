import { useInfiniteQuery } from '@tanstack/react-query';

import tokenStore from '@/shared/lib/tokenStore';

import responseAPI from '../api/responseAPI';

import type { Response } from './types';

const getData = async (offset: number, token: Promise<string | null>): Promise<Response[] | null> => {
  const response = await responseAPI.get(
    {
      limit: 20,
      offset,
    },
    await token,
  );
  return response.data ?? null;
};

const useResponsesQuery = () => {
  const token = tokenStore.get();

  return useInfiniteQuery({
    queryKey: ['responses'],
    queryFn: async ({ pageParam }) => await getData(pageParam, token),
    initialPageParam: 0,

    getNextPageParam: (lastPage, pages) => {
      if ((lastPage as Response[]).length < 20) {
        return undefined;
      }
      return pages.length * 20;
    },
  });
};

export default useResponsesQuery;
