import { useEffect } from 'react';

import VacancyCreateForm from '@/features/createVacancy';

import './styles.scss'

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