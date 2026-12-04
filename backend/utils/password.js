import bcrypt from 'bcryptjs';

// Hash bcrypt selalu diawali $2a$, $2b$, atau $2y$ diikuti cost (mis. $2b$10$)
const BCRYPT_PATTERN = /^\$2[aby]\$\d{2}\$/;

export const isHashed = (stored) => BCRYPT_PATTERN.test(stored || '');

export const hashPassword = (plain) => bcrypt.hash(plain, 10);

// Password lama masih plaintext di database. Dicocokkan langsung, lalu di-hash ulang saat login berhasil.
export const verifyPassword = (plain, stored) => {
  if (!stored) return Promise.resolve(false);
  if (isHashed(stored)) return bcrypt.compare(plain, stored);
  return Promise.resolve(stored === plain);
};
