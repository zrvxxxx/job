import type { Company } from '../model/types';

import './styles.scss';

const CompanyCard = ({ company, children }: { company: Company; children?: React.ReactNode }) => {
  const { name, createdAt } = company;

  return (
    <article className="company-card">
      <div className="company-card__content">
        <h3 className="company-card__title">{name}</h3>
        <p className="company-card__date">
          Создана: {new Date(createdAt).toLocaleDateString('ru-RU')}
        </p>
      </div>
      <div className="company-card__actions">{children}</div>
    </article>
  );
};

export default CompanyCard;
