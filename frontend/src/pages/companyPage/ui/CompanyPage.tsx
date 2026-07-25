import { lazy, Suspense, useEffect, useState } from "react";
import { useParams } from "react-router";

import useCompany from "@/entities/company/model/useCompany";
import VacancyCardSkeleton from "@/entities/vacancy/ui/VacancyCardSkeleton";
import Container from "@/shared/ui/container";

import './styles.scss'

const VacancyCard = lazy(() => import('@/entities/vacancy'))

const CompanyPage = () => {
  const { id } = useParams()

  const { data } = useCompany(id)

  const [mode, setMode] = useState<'about' | 'vacancies'>('about')
  
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  const renderContent = () => {
    if (mode === 'about') {
      return (
        <p className="company-page__description">{data.description}</p>
      )
    }

    return renderVacancies()
  }

  const renderVacancies = () => {
    return data.vacancies.map(vacancy => {
      return (
        <Suspense fallback={<VacancyCardSkeleton />}>
          <VacancyCard vacancy={vacancy} />
        </Suspense>
      )
    })
  }
  
  if (!data) {
    return null;
  }
  
  return (
    <Container>
      <div className="company-page">
        <section className="company-page__header">
          <div className="company-page__info">
            <h1 className="company-page__title">
              {data.name}
            </h1>
          </div>
        </section>
        <section className="company-page__navigation">
          <button
            onClick={() => setMode('about')}
            className={`company-page__button ${mode === 'about' ? 'company-page__button_active' : ''}`}
          >
            О компании
          </button>
          <button
            onClick={() => setMode('vacancies')}
            className={`company-page__button ${mode !== 'about' ? 'company-page__button_active' : ''}`}
          >
            Вакансии
          </button>
        </section>
        <section className="company-page__content">
          <h2 className="company-page__content-title">
            {mode === 'about' ? 'О компании' : 'Вакансии'}
          </h2>
          {renderContent()}
        </section>
      </div>
    </Container>
  );
}

export default CompanyPage