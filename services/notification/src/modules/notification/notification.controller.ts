import { type Response } from 'express';

import type { AuthenticatedRequest } from '@/types/express.js';

import { GetMineDto } from './dto/get-mine.dto.js';
import type NotificationService from './notification.service.js';

class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  async getMine(req: AuthenticatedRequest, res: Response) {
    const userId = req.user.userId;

    const options = GetMineDto(req.query);

    const notifications = await this.notificationService.getMine(userId, options);

    res.status(200).json({
      success: true,
      data: notifications,
    });
  }
}

export default NotificationController;
