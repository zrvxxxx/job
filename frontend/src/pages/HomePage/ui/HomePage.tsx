import Container from '@/shared/ui/Container/Container';
import VacancyList from '@/widgets/VacancyList';

import './styles.scss';

const HomePage = () => {
  return (
    <main className="home-page__main">
      <section className="home-page__vacancies">
        <Container>
          <VacancyList />
        </Container>
      </section>
    </main>
  );
};

export default HomePage;
