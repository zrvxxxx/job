import { useEffect } from 'react';

import VacancyCard from '@/entities/vacancy';
import CompanyCard from '@/entities/company';

import './styles.scss'

const EmployerDashboardPage = () => {
  const company = {
    id: 'sakjfksaj',
    name: 'oleg',
    created_at: 'sjfasdj',
    owner_user_id: 'aksdfsad',
  }

  const vacancy = {
    id: '123',
    title: 'oleg',
    company: 'gogle',
    salary: '5р',
    location: 'московка'
  }

  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <div className="employer-dashboard">
      <section className="employer-dashboard__companies">
        <h2>Мои компании:</h2>
        <div className='employer-dashboard__my-companies'>
          <CompanyCard company={company} />
          <CompanyCard company={company} />
          <CompanyCard company={company} />
        </div>
      </section>
      <section className="employer-dashboard__vacancies">
        <h2>Мои вакансии:</h2>
        <div className='employer-dashboard__my-vacancies'>
          <VacancyCard vacancy={vacancy} />
          <VacancyCard vacancy={vacancy} />
          <VacancyCard vacancy={vacancy} />
          <VacancyCard vacancy={vacancy} />
          <VacancyCard vacancy={vacancy} />
          <VacancyCard vacancy={vacancy} />
          <VacancyCard vacancy={vacancy} />
        </div>
      </section>
    </div>
  )
}

export default EmployerDashboardPage