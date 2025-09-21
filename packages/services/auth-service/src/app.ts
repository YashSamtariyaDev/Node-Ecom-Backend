import express from 'express';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes';
import { setupSwagger } from './swagger';
const app = express();
app.use(morgan('dev'));
app.use(express.json());
setupSwagger(app);

app.use('/api/auth', authRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

export default app;
