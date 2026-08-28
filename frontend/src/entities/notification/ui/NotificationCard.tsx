import type { NotificationCardProps } from '../model/types';

import './styles.scss';

const NotificationCard = (props: NotificationCardProps) => {
  const { id, title, message, createdAt } = props;

  return (
    <article className="notification-card" key={id}>
      <div className="notification-card__content">
        <h2 className="notification-card__title">{title}</h2>

        <p className="notification-card__message">{message}</p>

        <time className="notification-card__time">
          {new Date(createdAt).toLocaleDateString('ru-RU')}
        </time>
      </div>
    </article>
  );
};

export default NotificationCard;
