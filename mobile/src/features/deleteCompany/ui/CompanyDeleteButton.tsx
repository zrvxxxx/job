import DeleteButton from '@/shared/ui/deleteButton';

import useDeleteCompany from '../model/useDeleteCompany';

const CompanyDeleteButton = () => {
  const { onPress } = useDeleteCompany();

  return <DeleteButton onPress={onPress} />;
};

export default CompanyDeleteButton;
