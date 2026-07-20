import { lazy, Suspense, useEffect } from 'react';

import VacancyCreateFormSkeleton from '@/features/createVacancy/ui/VacancyCreateFormSkeleton';

import './styles.scss';

const VacancyCreateForm = lazy(() => import('@/features/createVacancy'));

const VacancyCreatePage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="vacancy-create-page__main">
      <Suspense fallback={<VacancyCreateFormSkeleton />}>
        <VacancyCreateForm />
      </Suspense>
    </main>
  );
};

export default VacancyCreatePage;
