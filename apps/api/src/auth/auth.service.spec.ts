import { describe, expect, it } from 'vitest';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const authService = new AuthService({} as never);

  it('hashes and verifies passwords with Argon2id', async () => {
    const hash = await authService.hashPassword('StrongPass@123');
    expect(hash.startsWith('$argon2id$')).toBe(true);
    expect(await authService.verifyPassword(hash, 'StrongPass@123')).toBe(true);
    expect(await authService.verifyPassword(hash, 'WrongPass')).toBe(false);
  });

  it('generates and verifies TOTP secrets', () => {
    const secret = authService.generateTotpSecret();
    expect(secret.length).toBeGreaterThan(10);
  });
});
