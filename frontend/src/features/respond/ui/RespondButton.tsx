import Button from '@/shared/ui/button';

import useCreateResponse from '../model/useCreateResponse';

import './styles.scss';

const RespondButton = ({ vacancyId }: { vacancyId: string }) => {
  const { onClick } = useCreateResponse(vacancyId);

  return (
    <Button onClick={onClick}>Откликнуться</Button>
  );
};

export default RespondButton;
