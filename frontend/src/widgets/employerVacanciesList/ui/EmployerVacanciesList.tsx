import { lazy, Suspense } from 'react';

import type { Vacancy } from '@/entities/vacancy/model/types';
import useMyVacanciesQuery from '@/entities/vacancy/model/useMyVacanciesQuery';
import VacancyCardSkeleton from '@/entities/vacancy/ui/VacancyCardSkeleton';
import tokenStorage from '@/shared/lib/tokenStorage';

import './styles.scss';
import CreateButton from '../../../shared/ui/createButton/CreateButton';

const VacancyCard = lazy(() => import('@/entities/vacancy'))

const EmployerVacanciesList = () => {
  const token = tokenStorage.get();

  const vacanciesQuery = useMyVacanciesQuery(token as string);

  const renderVacancies = () => {
    return vacanciesQuery.data?.map((vacancy: Vacancy) => {
      return (
        <Suspense key={vacancy.id} fallback={<VacancyCardSkeleton />}>
          <VacancyCard vacancy={vacancy} key={vacancy.id} />
        </Suspense>
      )
    });
  };

  return (
    <section className="employer-dashboard__vacancies">
      <div className='employer-dashboard__vacancies-header'>
        <h2>Мои вакансии:</h2>
        <CreateButton />
      </div>
      <div className="employer-dashboard__my-vacancies">
        {renderVacancies()}
      </div>
    </section>
  );
};

export default EmployerVacanciesList;
