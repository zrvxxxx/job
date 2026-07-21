import { useEffect } from 'react';
import { useParams } from 'react-router';

import CompanyCard from '@/entities/company/ui/CompanyCard';
import useVacancyQuery from '@/entities/vacancy/model/useVacancyQuery';

import './styles.scss';

const VacancyPage = () => {
  const { id } = useParams()
  
  const { data } = useVacancyQuery(id)
  
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);
  
  if (!data || !data?.company) {
    return null
  }

  return (
    <main className='vacancy-page__main'>
      <section className="vacancy-page">
        <header className="vacancy-page__header">
          <h1>{data?.title}</h1>
        </header>
        <div className="vacancy-page__info">
          <div className="vacancy-page__field">
            <span className="vacancy-page__label">Зарплата</span>
            <p>{data?.salary}</p>
          </div>
          <div className="vacancy-page__field">
            <span className="vacancy-page__label">Локация</span>
            <p>{data?.location}</p>
          </div>
          <div className="vacancy-page__field">
            <span className="vacancy-page__label">Дата публикации</span>
            <p>{data?.created_at}</p>
          </div>
        </div>
        <section className="vacancy-page__description">
          <h2>Описание вакансии</h2>
          <p>{data?.description}</p>
        </section>
        <section className="vacancy-page__company">
          <h2>Компания</h2>
          <CompanyCard company={data?.company} />
        </section>
      </section>
    </main>
  );
};

export default VacancyPage;
