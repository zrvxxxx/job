import { memo } from 'react';

import useCreateResponse from '../model/useCreateResponse';

import './styles.scss';

const RespondButton = ({ vacancyId }: { vacancyId: string }) => {
  const { onClick } = useCreateResponse(vacancyId);

  return (
    <button onClick={onClick} className="respond-button">
      Откликнуться
    </button>
  );
};

export default memo(RespondButton);
