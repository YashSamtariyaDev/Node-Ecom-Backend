import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { CartItem } from './models/cart-item.entity';
dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.MYSQL_HOST || 'localhost',
  port: Number(process.env.MYSQL_PORT) || 3306,
  username: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || 'root',
  database: process.env.MYSQL_DATABASE || 'ecom_cart',
  synchronize: true,
  logging: false,
  entities: [CartItem],
});


