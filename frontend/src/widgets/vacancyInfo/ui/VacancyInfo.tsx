import CompanyCard from '@/entities/company';

import type { VacancyInfoProps } from '../model/types';

import './styles.scss';

const VacancyInfo = (props: VacancyInfoProps) => {
  const { title, salary, location, description, createdAt, company } = props;

  return (
    <section className="vacancy-info">
      <header className="vacancy-info__header">
        <h1>{title}</h1>
      </header>
      <div className="vacancy-info__info">
        <div className="vacancy-info__field">
          <span className="vacancy-info__label">Зарплата</span>
          <p>{salary}</p>
        </div>
        <div className="vacancy-info__field">
          <span className="vacancy-info__label">Локация</span>
          <p>{location}</p>
        </div>
        <div className="vacancy-info__field">
          <span className="vacancy-info__label">Дата публикации</span>
          <p>{new Date(createdAt).toLocaleDateString('ru-RU')}</p>
        </div>
      </div>
      <section className="vacancy-info__description">
        <h2>Описание вакансии</h2>
        <p>{description}</p>
      </section>
      <section className="vacancy-info__company">
        <h2>Компания</h2>
        <CompanyCard company={company} />
      </section>
    </section>
  );
};

export default VacancyInfo;
