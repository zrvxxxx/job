import cors from 'cors';
import express from 'express';

import mainRouter from './routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use(mainRouter);

export default app;
