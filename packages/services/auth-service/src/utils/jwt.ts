import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET: Secret = process.env.JWT_SECRET ?? 'demotest';
// Normalize expiry: if an env is set to a very small numeric value (<30s), default to 3600s
const rawExpires = process.env.JWT_EXPIRES_IN;
let normalizedExpires: SignOptions['expiresIn'] = '3600';
if (rawExpires && rawExpires.trim().length > 0) {
  const asNumber = Number(rawExpires);
  if (!Number.isNaN(asNumber)) {
    normalizedExpires = (asNumber < 30 ? 3600 : asNumber) as unknown as SignOptions['expiresIn'];
  } else {
    normalizedExpires = rawExpires as SignOptions['expiresIn'];
  }
}
const JWT_EXPIRES_IN: SignOptions['expiresIn'] = normalizedExpires;

export function signAccessToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET);
}
