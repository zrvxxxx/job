import { useQuery } from "@tanstack/react-query"

import companyAPI from "../api/companyAPI"

const useMyCompanyQuery = (token: string) => {
  return useQuery({
    queryKey: ['my-companies'],
    queryFn: () => companyAPI.getMy(token)
  })
}

export default useMyCompanyQuery