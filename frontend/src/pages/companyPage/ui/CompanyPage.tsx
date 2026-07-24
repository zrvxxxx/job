import { useEffect } from "react";
import { useParams } from "react-router";

import useCompany from "@/entities/company/model/useCompany";
import Container from "@/shared/ui/container";

import './styles.scss'

const CompanyPage = () => {
  const { id } = useParams()

  const { data } = useCompany(id)
  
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
          <button className="company-page__button company-page__button_active">
            О компании
          </button>
          <button className="company-page__button">
            Вакансии
          </button>
        </section>
        <section className="company-page__content">
          <h2 className="company-page__content-title">
            О компании
          </h2>
          <p className="company-page__description">
            {data.description}
          </p>
        </section>
      </div>
    </Container>
  );
}

export default CompanyPage