import 'reflect-metadata';
import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import { AppDataSource } from './ormconfig';
import mysql from 'mysql2/promise';

const PORT = process.env.PORT || 4002;

async function ensureDatabaseExists() {
  const host = process.env.MYSQL_HOST || 'localhost';
  const port = Number(process.env.MYSQL_PORT) || 3306;
  const user = process.env.MYSQL_USER || 'root';
  const password = process.env.MYSQL_PASSWORD || 'root';
  const database = process.env.MYSQL_DATABASE || 'ecom_inventory';

  const connection = await mysql.createConnection({ host, port, user, password });
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
  await connection.end();
}

async function start() {
  try {
    await AppDataSource.initialize();
  } catch (err: any) {
    if (err?.code === 'ER_BAD_DB_ERROR') {
      console.warn(`Database not found. Creating database and retrying...`);
      await ensureDatabaseExists();
      await AppDataSource.initialize();
    } else {
      throw err;
    }
  }

  console.log('Inventory DB connected');
  app.listen(PORT, () => console.log(`Inventory service listening on ${PORT}`));
}

start().catch((err) => {
  console.error('Inventory service failed to start', err);
  process.exit(1);
});


