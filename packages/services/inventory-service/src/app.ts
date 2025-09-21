import express from 'express';
import morgan from 'morgan';
import inventoryRoutes from './routes/inventory.routes';
import { setupSwagger } from './swagger';

const app = express();
app.use(morgan('dev'));
app.use(express.json());
setupSwagger(app);

app.use('/api/inventory', inventoryRoutes);

export default app;


