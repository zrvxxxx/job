import { lazy, Suspense, useEffect } from 'react';

import useCompany from '@/entities/company/model/useCompany';
import Container from '@/shared/ui/container';
import DeleteButton from '@/shared/ui/deleteButton';
import CompanyInfoSkeleton from '@/widgets/companyInfo/ui/CompanyInfoSkeleton';

import './styles.scss';

const CompanyInfo = lazy(() => import('@/widgets/companyInfo'));

const CompanyPage = () => {
  const { data } = useCompany();

  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  if (!data) {
    return null;
  }

  return (
    <main className="company-page__main">
      <Container>
        <div className="company-page">
          <Suspense fallback={<CompanyInfoSkeleton />}>
            <CompanyInfo {...data} />
          </Suspense>
          <DeleteButton onClick={() => console.log('delete')} />
        </div>
      </Container>
    </main>
  );
};

export default CompanyPage;
