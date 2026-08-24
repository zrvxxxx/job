import pool from './infrastructure/postgres/pool.js';

import NotificationRepository from './modules/notification/notification.repository.js';
import NotificationService from './modules/notification/notification.service.js';

const notificationRepository = new NotificationRepository(pool);
export const notificationService = new NotificationService(notificationRepository);
