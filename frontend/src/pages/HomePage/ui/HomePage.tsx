import VacancyCard from '@/entities/vacancy';
import Container from '@/shared/ui/Container/Container';

import './styles.scss';

const HomePage = () => {
  const vacancy = {
    id: '12345',
    title: 'frontend',
    company: 'google',
    salary: '5 рублей',
    location: 'германия',
  };

  return (
    <main className="home-page__main">
      <section className="home-page__vacancies">
        <Container>
          <div className="vacancies">
            <h2 className="vacancies__title">Вакансии:</h2>
            <div className="vacancies__list">
              <VacancyCard vacancy={vacancy} />
            </div>
            <div className="vacancies__list">
              <VacancyCard vacancy={vacancy} />
            </div>
            <div className="vacancies__list">
              <VacancyCard vacancy={vacancy} />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default HomePage;
