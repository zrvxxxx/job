import { lazy, useEffect } from 'react';

import './styles.scss'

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
      <VacancyCreateForm />
    </main>
  );
}

export default VacancyCreatePage