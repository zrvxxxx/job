import { lazy, Suspense } from 'react';

import type { Company } from '@/entities/company/model/types';
import useMyCompaniesQuery from '@/entities/company/model/useMyCompaniesQuery';
import CompanyCardSkeleton from '@/entities/company/ui/CompanyCardSkeleton';
import CreateLink from '@/shared/ui/createLink';
import MainLink from '@/shared/ui/mainLink';

import './styles.scss';

const CompanyCard = lazy(() => import('@/entities/company'));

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
    <section className="employer-companies-list__companies">
      <div className="employer-companies-list__companies-header">
        <h2>Мои компании:</h2>
        <CreateLink to="/company/register" />
      </div>
      <div className="employer-companies-list__my-companies">{renderCompanies()}</div>
    </section>
  );
};

export default EmployerCompaniesList;
