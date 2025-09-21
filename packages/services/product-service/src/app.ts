import express from 'express';
import { setupSwagger } from './swagger';
import morgan from 'morgan';
import productRoutes from './routes/product.routes';

const app = express();
app.use(morgan('dev'));
app.use(express.json());
setupSwagger(app);

// Routes
app.use('/api/products', productRoutes);

export default app;
