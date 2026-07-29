import { lazy, Suspense, useEffect } from 'react';
import { useParams } from 'react-router';

import useVacancyQuery from '@/entities/vacancy/model/useVacancyQuery';
import VacancyInfoSkeleton from '@/widgets/vacancyInfo/ui/VacancyInfoSkeleton';

import './styles.scss';

const VacancyInfo = lazy(() => import('@/widgets/vacancyInfo/ui/VacancyInfo'));
const DeleteButton = lazy(() => import('@/shared/ui/deleteButton'));

const VacancySettingsPage = () => {
  const { id } = useParams();

  const { data } = useVacancyQuery(id);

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
    <main className="vacancy-settings-page__main">
      <Suspense fallback={<VacancyInfoSkeleton />}>
        <VacancyInfo {...data} />
      </Suspense>
      <DeleteButton onClick={() => console.log('delete')} />
    </main>
  );
};

export default VacancySettingsPage;
