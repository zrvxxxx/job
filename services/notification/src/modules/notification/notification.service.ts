import type NotificationRepository from "./notification.repository.js";

class NotificationService {
  constructor(private readonly notificationRepository: NotificationRepository) {}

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
    
  }
}

export default NotificationService
