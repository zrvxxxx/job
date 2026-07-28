import type { ResponseCardProps } from '../model/types';

import './styles.scss'

const ResponseCard = (props: ResponseCardProps) => {
  const {
    responseCreatedAt,
    vacancyTitle,
    vacancyLocation,
    companyName,
    userName,
    userEmail,
  } = props
  
  return (
    <article className="response-card">
      <header className="response-card__header">
        <div className="response-card__job-info">
          <h3 className="response-card__title">{vacancyTitle}</h3>
          <span className="response-card__company">Компания: {companyName}</span>
          <span className="response-card__location">Локация: {vacancyLocation}</span>
        </div>
        <time className="response-card__time" dateTime={responseCreatedAt}>
          {new Date(responseCreatedAt).toLocaleDateString('ru-RU')}
        </time>
      </header>
      <div className="response-card__body">
        <div className="response-card__user-info">
          <span className="response-card__user-label">Кандидат:</span>
          <span className="response-card__user-name">{userName}</span>
        </div>
        <div className="response-card__user-info">
          <span className="response-card__user-label">Email:</span>
          <a href={`mailto:oleg`} className="response-card__user-email">
            {userEmail}
          </a>
        </div>
      </div>
    </article>
  );
};

export default ResponseCard;
