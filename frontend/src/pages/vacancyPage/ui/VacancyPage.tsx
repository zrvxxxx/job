import { lazy, Suspense, useEffect } from 'react';

import useVacancyQuery from '@/entities/vacancy/model/useVacancyQuery';
import VacancyInfoSkeleton from '@/widgets/vacancyInfo/ui/VacancyInfoSkeleton';

import './styles.scss';

const VacancyInfo = lazy(() => import('@/widgets/vacancyInfo/ui/VacancyInfo'));

const VacancyPage = () => {
  const { data } = useVacancyQuery();

  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  if (!data || !data?.company) {
    return null;
  }

  return (
    <main className="vacancy-page__main">
      <Suspense fallback={<VacancyInfoSkeleton />}>
        <VacancyInfo {...data} />
      </Suspense>
    </main>
  );
};

export default VacancyPage;
