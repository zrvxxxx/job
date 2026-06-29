import VacancyCard from '@/entities/vacancy';

import './styles.scss';

const VacancyList = () => {
  const vacancy = {
    id: '12345',
    title: 'frontend',
    company: 'google',
    salary: '5 рублей',
    location: 'германия',
  };

  return (
    <div className="vacancies">
      <h2 className="vacancies__title">Вакансии:</h2>
      <div className="vacancies__list">
        <VacancyCard vacancy={vacancy} />
        <VacancyCard vacancy={vacancy} />
        <VacancyCard vacancy={vacancy} />
      </div>
    </div>
  );
};

export default VacancyList;
