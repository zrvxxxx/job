import { lazy, memo, Suspense, useEffect, useRef } from 'react';

import type { VacancyWithCompanyName } from '@/entities/vacancy/model/types';
import useVacanciesQuery from '@/entities/vacancy/model/useVacanciesQuery';
import VacancyCardSkeleton from '@/entities/vacancy/ui/VacancyCardSkeleton';
import RespondButton from '@/features/respond';
import MainLink from '@/shared/ui/mainLink';

import './styles.scss';

const VacancyCard = memo(
  lazy(() => import('@/entities/vacancy')),
  (prevProps, nextProps) =>
    prevProps.vacancy.id === nextProps.vacancy.id &&
    prevProps.vacancy.title === nextProps.vacancy.title &&
    prevProps.vacancy.location === nextProps.vacancy.location &&
    prevProps.vacancy.salary === nextProps.vacancy.salary &&
    prevProps.vacancy.companyName === nextProps.vacancy.companyName,
);

const Buttons = memo(({ vacancyId }: { vacancyId: string }) => {
  return (
    <>
      <RespondButton vacancyId={vacancyId} />
      <MainLink to={`/vacancy/${vacancyId}`}>Подробнее</MainLink>
    </>
  );
});

const VacancyList = () => {
  const loaderRef = useRef(null);

  const { data, fetchNextPage, hasNextPage } = useVacanciesQuery();

  const renderVacancies = () => {
    const vacancies: React.ReactNode[] = [];

    data?.pages.forEach((page: VacancyWithCompanyName[]) => {
      page.forEach((vacancy) =>
        vacancies.push(
          <Suspense key={vacancy.id} fallback={<VacancyCardSkeleton />}>
            <VacancyCard key={vacancy.id} vacancy={vacancy}>
              <Buttons vacancyId={vacancy.id} />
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
