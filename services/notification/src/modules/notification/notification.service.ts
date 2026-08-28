import type NotificationRepository from './notification.repository.js';

class NotificationService {
  constructor(private readonly notificationRepository: NotificationRepository) {}

  async getMine(userId: string, options: { limit: number; offset: number }) {
    const notifications = await this.notificationRepository.getByUserId(userId, options);

    return notifications.map((notification) => {
      return {
        id: notification.id,
        type: notification.type,
        userId: notification.user_id,
        title: notification.title,
        message: notification.message,
        createdAt: notification.created_at,
      };
    });
  }

  async handleEvent(event: any) {
    switch (event.type) {
      case 'NEW_RESPONSE':
        return await this.handleNewResponse(event);

      default:
        console.warn(`Unknown event type: ${event.type}`);
        return;
    }
  }

  async handleNewResponse(event: any) {
    const { response, vacancyOwner } = event.payload;

    const title = 'Новый отклик';
    const message = `${vacancyOwner.name} у вашей вакансии ещё один отклик`;

    const notification = await this.notificationRepository.create({
      type: event.type,
      userId: vacancyOwner.id,
      data: response,
      title,
      message,
    });

    return {
      id: notification.id,
      userId: notification.user_id,
      type: notification.type,
      title: notification.title,
      message: notification.message,
      createdAt: notification.created_at,
    };
  }
}

export default NotificationService;
