import { lazy, Suspense, useEffect } from 'react';

import Container from '@/shared/ui/container';
import EmployerGetStartedSkeleton from '@/widgets/employerGetStarted/ui/EmployerGetStartedSkeleton';

import './styles.scss';

const EmployerGetStarted = lazy(() => import('@/widgets/employerGetStarted/ui/EmployerGetStarted'));

const EmployerGetStartedPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="employer-get-started-page__main">
      <Container>
        <Suspense fallback={<EmployerGetStartedSkeleton />}>
          <EmployerGetStarted />
        </Suspense>
      </Container>
    </main>
  );
};

export default EmployerGetStartedPage;
