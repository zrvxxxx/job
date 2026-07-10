import { useQuery } from "@tanstack/react-query"

import vacancyAPI from "../api/vacancyAPI"

const useMyVacanciesQuery = (token: string) => {
  return useQuery({
    queryKey: ['my-vacancies'],
    queryFn: () => vacancyAPI.getAllMy(token)
  })
}

export default useMyVacanciesQuery