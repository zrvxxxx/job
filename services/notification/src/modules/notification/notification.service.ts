import type NotificationRepository from './notification.repository.js';

class NotificationService {
  constructor(private readonly notificationRepository: NotificationRepository) {}

  async getMine(userId: string, options: { limit: number; offset: number }) {
    return await this.notificationRepository.getByUserId(userId, options);
  }

  async handleEvent(event: any) {
    switch (event.type) {
      case 'NEW_RESPONSE':
        await this.handleNewResponse(event);
        break;

      default:
        console.warn(`Unknown event type: ${event.type}`);
    }
  }

  async handleNewResponse(event: any) {
    const { response, vacancyOwner } = event.payload;

    const title = 'Новый отклик';
    const message = `${vacancyOwner.name} у вашей вакансии ещё один отклик`;

    await this.notificationRepository.create({
      type: event.type,
      userId: vacancyOwner.id,
      data: response,
      title,
      message,
    });
  }
}

export default NotificationService;
