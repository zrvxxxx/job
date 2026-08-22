import DeleteButton from '@/shared/ui/deleteButton';

import useDeleteVacancy from '../model/useDeleteVacancy';

const VacancyDeleteButton = () => {
  const { onPress } = useDeleteVacancy();

  return <DeleteButton onPress={onPress} />;
};

export default VacancyDeleteButton;
