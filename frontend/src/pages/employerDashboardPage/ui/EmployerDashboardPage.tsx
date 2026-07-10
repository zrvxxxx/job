import { useEffect } from 'react';

import type { Company } from '@/entities/company/model/types';
import type { Vacancy } from '@/entities/vacancy/model/types';
import VacancyCard from '@/entities/vacancy';
import CompanyCard from '@/entities/company';
import useMyCompanyQuery from '@/entities/company/model/useMyCompaniesQuery';
import useMyVacancyQuery from '@/entities/vacancy/model/useMyVacanciesQuery';
import tokenStorage from '@/shared/lib/tokenStorage';

import './styles.scss'

const EmployerDashboardPage = () => {
  const token = tokenStorage.get()

  const companiesQuery = useMyCompanyQuery(token as string)
  const vacanciesQuery = useMyVacancyQuery(token as string)

  const renderCompanies = () => {
    return companiesQuery.data.map((company: Company) => {
      return (
        <CompanyCard company={company} />
      )
    })
  }

  const renderVacancies = () => {
    return vacanciesQuery.data.map((vacancy: Vacancy) => {
      return (
        <VacancyCard vacancy={vacancy} />
      )
    })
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
          {renderCompanies()}
        </div>
      </section>
      <section className="employer-dashboard__vacancies">
        <h2>Мои вакансии:</h2>
        <div className='employer-dashboard__my-vacancies'>
          {renderVacancies()}
        </div>
      </section>
    </div>
  )
}

export default EmployerDashboardPage