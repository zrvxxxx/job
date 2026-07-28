import { lazy } from 'react';

import Container from '@/shared/ui/container';

import './styles.scss';

const EmployerResponsesList = lazy(() => import('@/widgets/employerResponsesList'));

const EmployerResponsesPage = () => {
  return (
    <main className="employer-responses-page">
      <Container paddingInline={10} paddingBlock={40}>
        <EmployerResponsesList />
      </Container>
    </main>
  );
};

export default EmployerResponsesPage;
