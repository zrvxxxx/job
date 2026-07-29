import DeleteButton from "@/shared/ui/deleteButton"

import useDeleteVacancy from "../model/useDeleteVacancy"

const VacancyDeleteButton = ({ vacancyId }: { vacancyId: string }) => {
  const { onClick } = useDeleteVacancy(vacancyId)
  
  return <DeleteButton onClick={onClick} />
}

export default VacancyDeleteButton