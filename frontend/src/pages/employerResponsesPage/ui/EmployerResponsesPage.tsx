import ResponseCard from '@/entities/response';
import Container from '@/shared/ui/container';

import './styles.scss'

const EmployerResponsesPage = () => {
  return (
    <main className="responses-page">
      <Container paddingInline={10} paddingBlock={40}>
        <header className="responses-page__header">
          <h1 className="responses-page__title">Отклики кандидатов</h1>
          <p className="responses-page__subtitle">
            Здесь отображаются все кандидаты, откликнувшиеся на ваши вакансии.
          </p>
        </header>
        <section className="responses-page__list">
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
          <ResponseCard />
        </section>
      </Container>
    </main>
  );
};

export default EmployerResponsesPage;
