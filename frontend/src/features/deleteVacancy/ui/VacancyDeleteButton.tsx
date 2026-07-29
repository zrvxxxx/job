import DeleteButton from '@/shared/ui/deleteButton';

import useDeleteVacancy from '../model/useDeleteVacancy';

const VacancyDeleteButton = () => {
  const { onClick } = useDeleteVacancy();

  return <DeleteButton onClick={onClick} />;
};

export default VacancyDeleteButton;
