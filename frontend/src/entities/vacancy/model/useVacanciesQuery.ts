import { useInfiniteQuery } from "@tanstack/react-query";
import vacancyAPI from "../api/vacancyAPI";

const useVacanciesQuery = useInfiniteQuery({
    queryKey: ['vacancies'],
    queryFn: vacancyAPI.get,
    initialPageParam: 0,

    getNextPageParam: (lastPage, pages) => {
        if(lastPage.length < 20) return undefined
        return pages.length * 20
    }
})

export default useVacanciesQuery