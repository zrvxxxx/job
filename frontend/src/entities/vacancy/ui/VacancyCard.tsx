import { memo } from 'react';

import type { VacancyCardProps } from '../model/types';

import './styles.scss';

const VacancyCard = ({ vacancy, children }: VacancyCardProps) => {
  const { title, salary, location, companyName } = vacancy;

  return (
    <article className="vacancy-card" data-testid="vacancy-card">
      <div className="vacancy-card__header">
        <div className="vacancy-card__info">
          <h2 className="vacancy-card__title">{title}</h2>
          <p className="vacancy-card__company">{companyName}</p>
        </div>
        <div className="vacancy-card__salary">{salary}</div>
      </div>
      <div className="vacancy-card__location">{location}</div>
      <div className="vacancy-card__controllers">{children}</div>
    </article>
  );
};

export default memo(VacancyCard);
