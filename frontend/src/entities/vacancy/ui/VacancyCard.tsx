import { useNavigate } from 'react-router';

import type { VacancyWithCompanyName } from '../model/types';

import './styles.scss';

const VacancyCard = ({ vacancy }: { vacancy: VacancyWithCompanyName }) => {
  const { id, title, salary, location, company_name } = vacancy;

  const navigate = useNavigate()

  const editedTitle = title[0].toUpperCase() + title.slice(1);
  const editedLocation = location[0].toUpperCase() + location.slice(1);

  return (
    <article className="vacancy-card" data-testid="vacancy-card">
      <div className="vacancy-card__header">
        <div className="vacancy-card__info">
          <h2 className="vacancy-card__title">{editedTitle}</h2>
          <p className="vacancy-card__company">{company_name}</p>
        </div>
        <div className="vacancy-card__salary">{salary}</div>
      </div>
      <div className="vacancy-card__location">{editedLocation}</div>
      <button
        onClick={() => navigate(`/vacancy/${id}`)}
        className="vacancy-card__button"
      >Подробнее</button>
    </article>
  );
};

export default VacancyCard;
