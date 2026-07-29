import { lazy, Suspense, useState } from 'react';
import { useNavigate } from 'react-router';

import VacancyCardSkeleton from '@/entities/vacancy/ui/VacancyCardSkeleton';

import type { CompanyInfoProps } from '../model/types';

import './styles.scss';

const VacancyCard = lazy(() => import('@/entities/vacancy'));
const Button = lazy(() => import('@/shared/ui/button'));

const CompanyInfo = ({ name, description, vacancies }: CompanyInfoProps) => {
  const navigate = useNavigate()
  
  const [mode, setMode] = useState<'about' | 'vacancies'>('about');

  const renderContent = () => {
    if (mode === 'about') {
      return <p className="company-info__description">{description}</p>;
    }

    return renderVacancies();
  };

  const renderVacancies = () => {
    return vacancies.map((vacancy) => {
      return (
        <Suspense key={vacancy.id} fallback={<VacancyCardSkeleton />}>
          <VacancyCard key={vacancy.id} vacancy={vacancy}>
            <Button onClick={() => navigate(`/vacancy/${vacancy.id}`)}>Подробнее</Button>
          </VacancyCard>
        </Suspense>
      );
    });
  };

  return (
    <>
      <section className="company-info__header">
        <div className="company-info__info">
          <h1 className="company-info__title">{name}</h1>
        </div>
      </section>
      <section className="company-info__navigation">
        <button
          onClick={() => setMode('about')}
          className={`company-info__button ${mode === 'about' ? 'company-info__button_active' : ''}`}
        >
          О компании
        </button>
        <button
          onClick={() => setMode('vacancies')}
          className={`company-info__button ${mode !== 'about' ? 'company-info__button_active' : ''}`}
        >
          Вакансии
        </button>
      </section>
      <section className="company-info__content">
        <h2 className="company-info__content-title">
          {mode === 'about' ? 'О компании' : 'Вакансии'}
        </h2>
        {renderContent()}
      </section>
    </>
  );
};

export default CompanyInfo;
