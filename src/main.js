import express from 'express';
import indexRouter from './router/index.js';

const app = express();

app.use(express.json());

app.use('/api', indexRouter);

app.listen(3000, () => console.log('server tunning on port:', 3000));
