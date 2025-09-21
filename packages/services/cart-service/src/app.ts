import express from 'express';
import morgan from 'morgan';
import cartRoutes from './routes/cart.routes';
import { setupSwagger } from './swagger';

const app = express();
app.use(morgan('dev'));
app.use(express.json());
setupSwagger(app);

app.use('/api/cart', cartRoutes);

export default app;


