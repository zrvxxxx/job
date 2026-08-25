import './styles.scss'

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
};

const notifications: Notification[] = [
  {
    id: 1,
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    time: '5 минут назад',
    isRead: false,
  },
  {
    id: 2,
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    time: '30 минут назад',
    isRead: false,
  },
  {
    id: 3,
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    time: '2 часа назад',
    isRead: true,
  },
  {
    id: 4,
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    time: 'Вчера',
    isRead: true,
  },
  {
    id: 1,
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    time: '5 минут назад',
    isRead: false,
  },
  {
    id: 2,
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    time: '30 минут назад',
    isRead: false,
  },
  {
    id: 3,
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    time: '2 часа назад',
    isRead: true,
  },
  {
    id: 4,
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    time: 'Вчера',
    isRead: true,
  },
  {
    id: 1,
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    time: '5 минут назад',
    isRead: false,
  },
  {
    id: 2,
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    time: '30 минут назад',
    isRead: false,
  },
  {
    id: 3,
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    time: '2 часа назад',
    isRead: true,
  },
  {
    id: 4,
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    time: 'Вчера',
    isRead: true,
  },
  {
    id: 1,
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    time: '5 минут назад',
    isRead: false,
  },
  {
    id: 2,
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    time: '30 минут назад',
    isRead: false,
  },
  {
    id: 3,
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    time: '2 часа назад',
    isRead: true,
  },
  {
    id: 4,
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    time: 'Вчера',
    isRead: true,
  },
];

const UserNotificationsPage = () => {
  return (
    <main className="notifications-page">
      <div className="notifications-page__container">
        <header className="notifications-page__header">
          <h1 className="notifications-page__title">
            Уведомления
          </h1>
        </header>

        <section className="notifications-page__list">
          {notifications.map((notification) => (
            <article
              className="notification"
              key={notification.id}
            >
              <div className="notification__content">
                <h2 className="notification__title">
                  {notification.title}
                </h2>

                <p className="notification__message">
                  {notification.message}
                </p>

                <time className="notification__time">
                  {notification.time}
                </time>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default UserNotificationsPage