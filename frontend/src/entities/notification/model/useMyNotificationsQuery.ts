import { useInfiniteQuery } from "@tanstack/react-query"

const useMyNotitficationsQuery = () => {
  return useInfiniteQuery({
    queryKey: ['my-notifications'],
    
    
  })
}