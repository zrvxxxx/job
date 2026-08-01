import { lazy, Suspense } from 'react';

import type { Company } from '@/entities/company/model/types';
import useMyCompaniesQuery from '@/entities/company/model/useMyCompaniesQuery';
import CompanyCardSkeleton from '@/entities/company/ui/CompanyCardSkeleton';

import './styles.scss';

const CompanyCard = lazy(() => import('@/entities/company'));
const CreateLink = lazy(() => import('@/shared/ui/createLink'));
const MainLink = lazy(() => import('@/shared/ui/mainLink'));

const EmployerCompaniesList = () => {
  const companiesQuery = useMyCompaniesQuery();

  const renderCompanies = () => {
    return companiesQuery.data?.map((company: Company) => {
      return (
        <Suspense key={company.id} fallback={<CompanyCardSkeleton />}>
          <CompanyCard company={company} key={company.id}>
            <MainLink to={`/company/${company.id}/settings`}>Настройки</MainLink>
          </CompanyCard>
        </Suspense>
      );
    });
  };

  return (
    <section className="employer-dashboard__companies">
      <div className="employer-dashboard__companies-header">
        <h2>Мои компании:</h2>
        <CreateLink to="/company/register" />
      </div>
      <div className="employer-dashboard__my-companies">{renderCompanies()}</div>
    </section>
  );
};

export default EmployerCompaniesList;
