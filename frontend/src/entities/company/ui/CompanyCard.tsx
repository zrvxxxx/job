import { Link } from 'react-router';

import type { Company } from '../model/types';

import './styles.scss';

const CompanyCard = ({ company }: { company: Company }) => {
  const { id, name, createdAt } = company;

  return (
    <article className="company-card">
      <div className="company-card__content">
        <h3 className="company-card__title">{name}</h3>
        <p className="company-card__date">
          Создана: {new Date(createdAt).toLocaleDateString('ru-RU')}
        </p>
      </div>
      <div className="company-card__actions">
        <Link to={`/company/${id}`} className="secondary-button">
          Подробнее
        </Link>
      </div>
    </article>
  );
};

export default CompanyCard;
