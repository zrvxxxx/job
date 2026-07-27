import './styles.scss'

const ResponseCard = () => {
  return (
    <article className="response-card">
      <header className="response-card__header">
        <div className="response-card__job-info">
          <h3 className="response-card__title">frontend</h3>
          <span className="response-card__company">Компания: google</span>
          <span className="response-card__location">Локация: moscow</span>
        </div>
        <time className="response-card__time" dateTime={'12'}>
          12
        </time>
      </header>
      <div className="response-card__body">
        <div className="response-card__user-info">
          <span className="response-card__user-label">Кандидат:</span>
          <span className="response-card__user-name">олег</span>
        </div>
        <div className="response-card__user-info">
          <span className="response-card__user-label">Email:</span>
          <a href={`mailto:oleg`} className="response-card__user-email">
            oleg
          </a>
        </div>
      </div>
    </article>
  );
};

export default ResponseCard;
