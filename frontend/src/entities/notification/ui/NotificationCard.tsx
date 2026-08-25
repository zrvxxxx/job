import type { NotificationCardProps } from '../model/types';

import './styles.scss'

const NotificationCard = (props: NotificationCardProps) => {
  const { id, title, message, createdAt } = props;

  return (
    <article className="notification" key={id}>
      <div className="notification__content">
        <h2 className="notification__title">{title}</h2>

        <p className="notification__message">{message}</p>

        <time className="notification__time">{createdAt}</time>
      </div>
    </article>
  );
};

export default NotificationCard;
