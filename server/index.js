import express from 'express';
import { PORT } from './config/env.js';
import authrouter from './routes/auth.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import cvrouter from './routes/cv.js';
import arcjetMiddleware from './midelware/arcjet_mid.js';

const app = express();

app.use(cors({
  origin: true, 
  methods: ["POST", "GET"],
  credentials: true
}));
app.get('/ping', (req, res) => res.send('pong'));


app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(cookieParser());

app.use('/auth', authrouter);
app.use(cvrouter);
app.use(arcjetMiddleware);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on 0.0.0.0:${PORT}`);
});