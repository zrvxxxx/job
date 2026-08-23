import type NotificationRepository from "./notification.repository.js";

class NotificationService {
  constructor(private readonly notificationRepository: NotificationRepository) {}
}

export default NotificationService