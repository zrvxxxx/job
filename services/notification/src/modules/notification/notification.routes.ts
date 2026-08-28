import { Router } from 'express';

import { notificationController } from '@/instances.js';
import authenticate from '@/middlewares/authenticate.js';
import asyncHandler from '@/utils/asyncHandler.js';

const notificationRouter = Router();

notificationRouter.get(
  '/my',
  authenticate,
  asyncHandler(notificationController.getMine.bind(notificationController)),
);

export default notificationRouter;
