import 'reflect-metadata';
import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import { AppDataSource } from './ormconfig';

const PORT = process.env.PORT || 4000;

AppDataSource.initialize()
  .then(() => {
    console.log('DB connected');
    // seed default admin
    import('./services/auth.service').then(async ({ AuthService }) => {
      const svc = new AuthService();
      const repo = (await import('./ormconfig')).AppDataSource.getRepository((await import('./models/user.entity')).User);
      const existing = await repo.findOneBy({ email: 'admin@gmail.com' });
      if (!existing) {
        await svc.createUser('admin@gmail.com', 'admin123', 'admin');
        console.log('Seeded default admin admin@gmail.com');
      }
    });
    app.listen(PORT, () => console.log(`Auth service listening on ${PORT}`));
  })
  .catch((err) => {
    console.error('DB init failed', err);
    process.exit(1);
  });
