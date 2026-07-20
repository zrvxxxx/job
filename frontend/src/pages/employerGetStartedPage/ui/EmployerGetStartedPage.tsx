import { useEffect } from 'react';

import Container from '@/shared/ui/container';
import EmployerGetStarted from '@/widgets/employerGetStarted/ui/EmployerGetStarted';

import './styles.scss';

const EmployerGetStartedPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);
  
  return (
    <main className='employer-get-started-page__main'>
      <Container>
        <EmployerGetStarted />
      </Container>
    </main>
  );
};

export default EmployerGetStartedPage;
