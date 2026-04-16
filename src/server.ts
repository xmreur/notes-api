import express from 'express';
import { logger } from './middlewares/logger.middleware.js';

const app = express();

app.use(express.json());
app.use(logger);


// Import and apply routers
import authRouter from './modules/auth/auth.router.js';
import notesRouter from './modules/notes/notes.router.js';

app.use('/auth', authRouter);
app.use('/notes', notesRouter);

export default app;