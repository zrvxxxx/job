import { useInfiniteQuery } from "@tanstack/react-query"

import tokenStorage from "@/shared/lib/tokenStorage"

import notificationAPI from "../api/notificationAPI"

const getMyNotifications = async (token: string | null, offset: number) => {
  const response = await notificationAPI.getMine(
    token,
    { limit: 20, offset }
  )
  return response.data ?? null
}

const useMyNotitficationsQuery = () => {
  const token = tokenStorage.get()
  
  return useInfiniteQuery({
    queryKey: ['my-notifications'],
    queryFn: async ({ pageParam }) => await getMyNotifications(token, pageParam),
    initialPageParam: 0,
    
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < 20) {
        return undefined;
      }
      return pages.length * 20;
    }
  })
}

export default useMyNotitficationsQuery