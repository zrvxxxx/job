import { useInfiniteQuery } from "@tanstack/react-query"

import responseAPI from "../api/responseAPI"

const getData = async (offset: number, token: string) => {
  const response = await responseAPI.get({
    limit: 20,
    offset,
  }, token)
  return response.data ?? null
}

const useResponsesQuery = (token: string) => {
  return useInfiniteQuery({
    queryKey: ['responses'],
    queryFn: ({ pageParam }) => getData(pageParam, token),
    initialPageParam: 0,

    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < 20) {return undefined}
      return pages.length * 20
    }
  })
}

export default useResponsesQuery