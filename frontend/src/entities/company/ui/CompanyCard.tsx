import { useNavigate } from 'react-router';

import type { Company } from '../model/types';

import './styles.scss';

const CompanyCard = ({ company }: { company: Company }) => {
  const { id, name, created_at } = company;

  const navigate = useNavigate()

  return (
    <article className="company-card">
      <div className="company-card__content">
        <h3 className="company-card__title">{name}</h3>
        <p className="company-card__date">
          Создана: {new Date(created_at).toLocaleDateString('ru-RU')}
        </p>
      </div>
      <div className="company-card__actions">
        <button
          onClick={() => navigate(`/vacancy/${id}`)}
          className="secondary-button"
        >Подробнее</button>
      </div>
    </article>
  );
};

export default CompanyCard;
