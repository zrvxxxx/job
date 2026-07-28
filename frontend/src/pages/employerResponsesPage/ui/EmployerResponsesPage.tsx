import Container from '@/shared/ui/container';
import EmployerResponsesList from '@/widgets/employerResponsesList';

import './styles.scss'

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
