import { useEffect } from 'react';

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
      vacancy create page
    </main>
  );
}

export default VacancyCreatePage