import { lazy, Suspense, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';

import type { VacancyWithCompanyName } from '@/entities/vacancy/model/types';
import useVacanciesQuery from '@/entities/vacancy/model/useVacanciesQuery';
import VacancyCardSkeleton from '@/entities/vacancy/ui/VacancyCardSkeleton';

import './styles.scss';

const VacancyCard = lazy(() => import('@/entities/vacancy'));
const RespondButton = lazy(() => import('@/features/respond'));
const Button = lazy(() => import('@/shared/ui/button'));

const VacancyList = () => {
  const navigate = useNavigate()
  
  const loaderRef = useRef(null);

  const { data, fetchNextPage, hasNextPage } = useVacanciesQuery();

  const renderVacancies = () => {
    const vacancies: React.ReactNode[] = [];

    data?.pages.forEach((page: VacancyWithCompanyName[]) => {
      page.forEach((vacancy) =>
        vacancies.push(
          <Suspense key={vacancy.id} fallback={<VacancyCardSkeleton />}>
            <VacancyCard key={vacancy.id} vacancy={vacancy}>
              <RespondButton vacancyId={vacancy.id} />
              <Button onClick={() => navigate(`/vacancy/${vacancy.id}`)}>Подробнее</Button>
            </VacancyCard>
          </Suspense>,
        ),
      );
    });

    return vacancies;
  };

  useEffect(() => {
    const loaderTarget = loaderRef.current;
    if (!loaderTarget) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;

      if (entry.isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });

    observer.observe(loaderTarget);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  return (
    <div className="vacancies">
      <h2 className="vacancies__title">Вакансии:</h2>
      <div className="vacancies__list">
        {renderVacancies()}
        <div ref={loaderRef} />
      </div>
    </div>
  );
};

export default VacancyList;
