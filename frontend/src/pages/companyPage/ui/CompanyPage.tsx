import Container from "@/shared/ui/container";

import './styles.scss'

const CompanyPage = () => {
  return (
    <Container>
      <div className="company-page">
        <section className="company-page__header">
          <div className="company-page__info">
            <h1 className="company-page__title">
              Google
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
            Google — международная технологическая компания,
            специализирующаяся на интернет-сервисах, облачных
            вычислениях и разработке программного обеспечения.
          </p>
        </section>
      </div>
    </Container>
  );
}

export default CompanyPage