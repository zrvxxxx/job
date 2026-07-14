import { lazy, useEffect } from 'react';

import './styles.scss';

const EmployerCompaniesList = lazy(() => import('@/widgets/employerCompaniesList'));
const EmployerVacanciesList = lazy(() => import('@/widgets/employerVacanciesList'));

const EmployerDashboardPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <div className="employer-dashboard">
      <EmployerCompaniesList />
      <EmployerVacanciesList />
    </div>
  );
};

export default EmployerDashboardPage;
