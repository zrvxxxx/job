import cors from 'cors';
import express from 'express';

import pool from './config/postgres.js';
import errorMiddleware from './middlewares/error.middleware.js';
import logger from './middlewares/logger.middleware.js';
import AuthController from './modules/auth/auth.controller.js';
import AuthService from './modules/auth/auth.service.js';
import UserController from './modules/users/user.controller.js';
import UserRepository from './modules/users/user.repository.js';
import UserService from './modules/users/user.service.js';

const app = express();

app.use(logger);
app.use(cors());
app.use(express.json());

const userRepository = new UserRepository(pool);
const userService = new UserService(userRepository);
const userController = new UserController(userService);
app.use('/user', userController.router);

const authService = new AuthService(userRepository);
const authController = new AuthController(authService);
app.use('/auth', authController.router);

app.use(errorMiddleware);

export default app;
