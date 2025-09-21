import { AppDataSource } from "../ormconfig";
import { User } from "../models/user.entity";
import bcrypt from 'bcrypt';

export class AuthService {
  private repo = AppDataSource.getRepository(User);

  async createUser(email: string, password: string, role: 'admin' | 'customer' = 'customer') {
    const hashed = await bcrypt.hash(password, 10);
    const user = this.repo.create({ email, password: hashed, role });
    return this.repo.save(user);
  }

  async validateUser(email: string, password: string) {
    const user = await this.repo.findOneBy({ email });
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.password);
    return ok ? user : null;
  }
}
