import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router';

import type { Company } from '@/entities/company/model/types';
import useMyCompanyQuery from '@/entities/company/model/useMyCompaniesQuery';
import CompanyCardSkeleton from '@/entities/company/ui/CompanyCardSkeleton';
import tokenStorage from '@/shared/lib/tokenStorage';
import CreateButton from '@/shared/ui/createButton';

import './styles.scss';

const CompanyCard = lazy(() => import('@/entities/company'));

const EmployerCompaniesList = () => {
  const navigate = useNavigate();

  const token = tokenStorage.get();

  const companiesQuery = useMyCompanyQuery(token as string);
  
  const onClick = () => {
    navigate('/company/register');
  };

  const renderCompanies = () => {
    return companiesQuery.data?.map((company: Company) => {
      return (
        <Suspense key={company.id} fallback={<CompanyCardSkeleton />}>
          <CompanyCard company={company} key={company.id} />
        </Suspense>
      );
    });
  };

  return (
    <section className="employer-dashboard__companies">
      <div className="employer-dashboard__companies-header">
        <h2>Мои компании:</h2>
        <CreateButton onClick={onClick} />
      </div>
      <div className="employer-dashboard__my-companies">{renderCompanies()}</div>
    </section>
  );
};

export default EmployerCompaniesList;
