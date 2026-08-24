import cors from 'cors';
import express from 'express';

import pool from './config/postgres.js';
import error from './middlewares/error.js';
import logger from './middlewares/logger.js';
import AuthController from './modules/auth/auth.controller.js';
import AuthService from './modules/auth/auth.service.js';
import CompanyController from './modules/company/company.controller.js';
import CompanyRepository from './modules/company/company.repository.js';
import CompanyService from './modules/company/company.service.js';
import ResponseController from './modules/response/response.controller.js';
import ResponseRepository from './modules/response/response.repository.js';
import ResponseService from './modules/response/response.service.js';
import UserController from './modules/user/user.controller.js';
import UserRepository from './modules/user/user.repository.js';
import UserService from './modules/user/user.service.js';
import VacancyController from './modules/vacancy/vacancy.controller.js';
import VacancyRepository from './modules/vacancy/vacancy.repository.js';
import VacancyService from './modules/vacancy/vacancy.service.js';

const app = express();

app.use(logger);
app.use(cors());
app.use(express.json());

const userRepository = new UserRepository(pool);
const userService = new UserService(userRepository);
const userController = new UserController(userService);
app.use('/users', userController.router);

const authService = new AuthService(userRepository);
const authController = new AuthController(authService);
app.use('/auth', authController.router);

const companyRepository = new CompanyRepository(pool);
const companyService = new CompanyService(companyRepository);
const companyController = new CompanyController(companyService);
app.use('/companies', companyController.router);

const vacancyRepository = new VacancyRepository(pool);
const vacancyService = new VacancyService(vacancyRepository);
const vacancyController = new VacancyController(vacancyService);
app.use('/vacancies', vacancyController.router);

const responseRepository = new ResponseRepository(pool);
const responseService = new ResponseService(responseRepository, userService);
const responseController = new ResponseController(responseService);
app.use('/responses', responseController.router);

app.use(error);

export default app;
