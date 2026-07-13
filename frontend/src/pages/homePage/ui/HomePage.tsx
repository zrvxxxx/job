import Container from '@/shared/ui/container';
import VacancyList from '@/widgets/vacancyList';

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
