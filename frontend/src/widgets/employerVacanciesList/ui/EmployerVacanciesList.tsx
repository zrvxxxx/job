import { lazy, Suspense } from 'react';

import type { VacancyWithCompanyName } from '@/entities/vacancy/model/types';
import useMyVacanciesQuery from '@/entities/vacancy/model/useMyVacanciesQuery';
import VacancyCardSkeleton from '@/entities/vacancy/ui/VacancyCardSkeleton';
import tokenStorage from '@/shared/lib/tokenStorage';

import './styles.scss';

const MainLink = lazy(() => import('@/shared/ui/mainLink'));
const CreateLink = lazy(() => import('@/shared/ui/createLink'));
const VacancyCard = lazy(() => import('@/entities/vacancy'));

const EmployerVacanciesList = () => {
  const token = tokenStorage.get();

  const vacanciesQuery = useMyVacanciesQuery(token as string);
  
  const renderVacancies = () => {
    return vacanciesQuery.data?.map((vacancy: VacancyWithCompanyName) => {
      return (
        <Suspense key={vacancy.id} fallback={<VacancyCardSkeleton />}>
          <VacancyCard vacancy={vacancy} key={vacancy.id}>
            <MainLink to={`/vacancy/${vacancy.id}/settings`}>Настройки</MainLink>
          </VacancyCard>
        </Suspense>
      );
    });
  };

  return (
    <section className="employer-dashboard__vacancies">
      <div className="employer-dashboard__vacancies-header">
        <h2>Мои вакансии:</h2>
        <CreateLink to='/vacancy/create' />
      </div>
      <div className="employer-dashboard__my-vacancies">{renderVacancies()}</div>
    </section>
  );
};

export default EmployerVacanciesList;
