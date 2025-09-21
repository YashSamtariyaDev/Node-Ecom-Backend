import 'reflect-metadata';
import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import { AppDataSource } from './ormconfig';

const PORT = process.env.PORT || 4001;

AppDataSource.initialize()
  .then(() => {
    console.log('DB connected');
    app.listen(PORT, () => console.log(`Product service listening on ${PORT}`));
  })
  .catch((err) => {
    console.error('DB init failed', err);
    process.exit(1);
  });
