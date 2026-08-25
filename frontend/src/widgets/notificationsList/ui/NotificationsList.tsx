import NotificationCard from "@/entities/notification";

import './styles.scss'

type Notification = {
  id: string;
  title: string;
  message: string;
  createdAt: string;
};

const notifications: Notification[] = [
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    createdAt: '5 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    createdAt: '30 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    createdAt: '2 часа назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    createdAt: 'Вчера',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    createdAt: '5 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    createdAt: '30 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    createdAt: '2 часа назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    createdAt: 'Вчера',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    createdAt: '5 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    createdAt: '30 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    createdAt: '2 часа назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    createdAt: 'Вчера',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Иван Иванов откликнулся на вакансию Frontend Developer',
    createdAt: '5 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый отклик',
    message: 'Алексей Смирнов откликнулся на вакансию Backend Developer',
    createdAt: '30 минут назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Новый ответ',
    message: 'Работодатель ответил на ваш отклик',
    createdAt: '2 часа назад',
  },
  {
    id: 'asdfadsfasfds',
    title: 'Вакансия опубликована',
    message: 'Вакансия Frontend Developer успешно опубликована',
    createdAt: 'Вчера',
  },
];

const NotificationsList = () => {
  return (
    <div>
      <h2 className="notifications-page__title">Уведомления</h2>

      <section className="notifications-page__list">
        {notifications.map((notification) => (
          <NotificationCard {...notification} />
        ))}
      </section>
    </div>
  );
};

export default NotificationsList;
