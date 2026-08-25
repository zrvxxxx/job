import type NotificationService from "./notification.service.js";
import { type Request, type Response } from 'express'

class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  async getMine(req: Request, res: Response) {
    
  }
}

export default NotificationController