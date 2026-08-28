import cors from 'cors';
import express from 'express';

import error from './middlewares/error.js';
import logger from './middlewares/logger.js';
import mainRouter from './routes.js';

const app = express();

app.use(logger)

app.use(cors());
app.use(express.json());

app.use(mainRouter);

app.use(error)

export default app;
