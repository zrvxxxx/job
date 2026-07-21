import { useEffect } from 'react';
import { useParams } from 'react-router';

import type { Company } from '@/entities/company/model/types';
import CompanyCard from '@/entities/company/ui/CompanyCard';
import useVacancyQuery from '@/entities/vacancy/model/useVacancyQuery';

import type { VacancyPageProps } from '../model/types';

import './styles.scss';

const VacancyPage = (_props: VacancyPageProps) => {
  const { id } = useParams()
  
  const { data } = useVacancyQuery(id)

  const company = {
    id: data?.company?.company_id,
    name: data?.company?.company_name,
    created_at: data?.company?.company_created_at,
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
          <CompanyCard company={company as Company} />
        </section>
      </section>
    </main>
  );
};

export default VacancyPage;
