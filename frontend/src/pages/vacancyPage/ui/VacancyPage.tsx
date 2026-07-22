import { useEffect } from 'react';
import { useParams } from 'react-router';

import useVacancyQuery from '@/entities/vacancy/model/useVacancyQuery';
import VacancyInfo from '@/widgets/vacancyInfo/ui/VacancyInfo';

import './styles.scss';

const VacancyPage = () => {
  const { id } = useParams()
  
  const { data } = useVacancyQuery(id)
  
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);
  
  if (!data || !data?.company) {
    return null
  }

  return (
    <main className='vacancy-page__main'>
      <VacancyInfo {...data} />
    </main>
  );
};

export default VacancyPage;
