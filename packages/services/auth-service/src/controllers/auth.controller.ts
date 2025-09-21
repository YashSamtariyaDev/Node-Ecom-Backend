import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { RequestHandler } from 'express';
import { signAccessToken, verifyToken } from '../utils/jwt';

const authService = new AuthService();

export async function signup(req: Request, res: Response) {
  const { email, password } = req.body; // role is ignored here; customers only
  try {
    const user = await authService.createUser(email, password, 'customer');
    res.status(201).json({ message: "User registered successfully",id: user.id, email: user.email });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await authService.validateUser(email, password);
  if (!user) return res.status(401).json({ error: 'invalid credentials' });

  const token = signAccessToken({ sub: user.id, email: user.email, role: user.role });
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
}

export const createUserByAdmin: RequestHandler = async (req, res) => {
  const { email, password, role } = req.body;
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Admin access only' });
  if (role !== 'admin' && role !== 'customer') return res.status(400).json({ message: 'Invalid role' });
  try {
    const user = await authService.createUser(email, password, role);
    res.status(201).json({ id: user.id, email: user.email, role: user.role });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const introspect: RequestHandler = async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Authorization token missing' });
  try {
    const payload = verifyToken(token) as any;
    const user = { id: payload.sub || payload.id, email: payload.email, role: payload.role };
    return res.json({ valid: true, user });
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
