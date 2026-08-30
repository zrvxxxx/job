import { lazy, Suspense } from 'react';

import type { VacancyWithCompanyName } from '@/entities/vacancy/model/types';
import useMyVacanciesQuery from '@/entities/vacancy/model/useMyVacanciesQuery';
import VacancyCardSkeleton from '@/entities/vacancy/ui/VacancyCardSkeleton';
import CreateLink from '@/shared/ui/createLink';
import MainLink from '@/shared/ui/mainLink';

import './styles.scss';

const VacancyCard = lazy(() => import('@/entities/vacancy'));

const EmployerVacanciesList = () => {
  const vacanciesQuery = useMyVacanciesQuery();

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
    <section className="employer-vacancies-list__vacancies">
      <div className="employer-vacancies-list__vacancies-header">
        <h2>Мои вакансии:</h2>
        <CreateLink to="/vacancy/create" />
      </div>
      <div className="employer-vacancies-list__my-vacancies">{renderVacancies()}</div>
    </section>
  );
};

export default EmployerVacanciesList;
