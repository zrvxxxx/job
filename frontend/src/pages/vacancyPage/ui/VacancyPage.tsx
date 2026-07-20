import { useEffect } from 'react';

import CompanyCard from '@/entities/company/ui/CompanyCard';

import type { VacancyPageProps } from '../model/types';

import './styles.scss';

const VacancyPage = (_props: VacancyPageProps) => {
  const company = {
    id: 'ajskdfasjdf',
    name: 'ksjflksd',
    created_at: 'sjdfalsdf',
    owner_user_id: 'asjflkasjflkjs'
  }
  
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className='vacancy-page__main'>
      <section className="vacancy-page">
        <header className="vacancy-page__header">
          <h1>jsfajdsflk</h1>
        </header>
        <div className="vacancy-page__info">
          <div className="vacancy-page__field">
            <span className="vacancy-page__label">Зарплата</span>
            <p>asdfasdfasdf</p>
          </div>
          <div className="vacancy-page__field">
            <span className="vacancy-page__label">Локация</span>
            <p>asdfasdfasdfa</p>
          </div>
          <div className="vacancy-page__field">
            <span className="vacancy-page__label">Дата публикации</span>
            <p>dfadsfasdf</p>
          </div>
        </div>
        <section className="vacancy-page__description">
          <h2>Описание вакансии</h2>
          <p>asdfasdfasdfa</p>
        </section>
        <section className="vacancy-page__company">
          <h2>Компания</h2>
          <CompanyCard company={company} />
        </section>
      </section>
    </main>
  );
};

export default VacancyPage;
