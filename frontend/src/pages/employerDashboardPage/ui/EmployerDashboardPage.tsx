import { useEffect } from 'react';

import EmployerCompaniesList from '@/widgets/employerCompaniesList';
import EmployerVacanciesList from '@/widgets/employerVacanciesList';

import './styles.scss';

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
