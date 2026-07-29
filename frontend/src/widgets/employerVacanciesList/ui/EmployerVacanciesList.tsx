import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router';

import type { VacancyWithCompanyName } from '@/entities/vacancy/model/types';
import useMyVacanciesQuery from '@/entities/vacancy/model/useMyVacanciesQuery';
import VacancyCardSkeleton from '@/entities/vacancy/ui/VacancyCardSkeleton';
import tokenStorage from '@/shared/lib/tokenStorage';

import './styles.scss';

const Button = lazy(() => import('@/shared/ui/button'));
const CreateButton = lazy(() => import('@/shared/ui/createButton/CreateButton'));
const VacancyCard = lazy(() => import('@/entities/vacancy'));

const EmployerVacanciesList = () => {
  const navigate = useNavigate();

  const token = tokenStorage.get();

  const vacanciesQuery = useMyVacanciesQuery(token as string);

  const onClick = () => {
    navigate('/vacancy/create');
  };

  const renderVacancies = () => {
    return vacanciesQuery.data?.map((vacancy: VacancyWithCompanyName) => {
      return (
        <Suspense key={vacancy.id} fallback={<VacancyCardSkeleton />}>
          <VacancyCard vacancy={vacancy} key={vacancy.id}>
            <Button onClick={() => navigate(`/vacancy/${vacancy.id}/settings`)}>Настройки</Button>
          </VacancyCard>
        </Suspense>
      );
    });
  };

  return (
    <section className="employer-dashboard__vacancies">
      <div className="employer-dashboard__vacancies-header">
        <h2>Мои вакансии:</h2>
        <CreateButton onClick={onClick} />
      </div>
      <div className="employer-dashboard__my-vacancies">{renderVacancies()}</div>
    </section>
  );
};

export default EmployerVacanciesList;
