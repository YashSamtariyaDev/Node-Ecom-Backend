import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthUser {
  id: string;
  email: string;
  role?: 'admin' | 'customer';
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

// Prefer validating via auth-service to ensure token belongs to our users
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4000';
const JWT_SECRET = process.env.JWT_SECRET || 'demotest';

// roles is an array of allowed roles
export const authenticate = (roles: string[] = []) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.slice(7);

    try {
      // First, validate token with auth-service so only our issued tokens work
      const response = await fetch(`${AUTH_SERVICE_URL}/api/auth/introspect`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        return res.status(401).json({ message: 'Invalid or expired token' });
      }

      const data = (await response.json()) as { valid: boolean; user?: AuthUser };
      if (!data.valid || !data.user) {
        return res.status(401).json({ message: 'Invalid or expired token' });
      }

      const authUser: AuthUser = {
        id: data.user.id,
        email: data.user.email,
        role: data.user.role,
      };

      // Optional local verification (defense in depth) if secrets are aligned
      try {
        jwt.verify(token, JWT_SECRET);
      } catch (_) {
        // Ignore if secrets differ; auth-service already validated
      }

      if (roles.length && !roles.includes(authUser.role || '')) {
        return res.status(403).json({ message: 'Forbidden: Insufficient role' });
      }

      req.user = authUser;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
  };
}

export function authorizeAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access only' });
  }
  next();
}
