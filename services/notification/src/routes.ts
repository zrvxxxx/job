import { Router } from 'express';

import notificationRouter from './modules/notification/notification.routes.js';

const mainRouter = Router();

mainRouter.use('/notifications', notificationRouter);

export default mainRouter;
