import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import { authenticator } from 'otplib';
import { createHash, randomBytes } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterInput, LoginInput, normalizeBdPhone } from '@organik/validation';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async hashPassword(password: string): Promise<string> {
    return argon2.hash(password, { type: argon2.argon2id });
  }

  async verifyPassword(hash: string, password: string): Promise<boolean> {
    return argon2.verify(hash, password);
  }

  hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  generateTotpSecret(): string {
    return authenticator.generateSecret();
  }

  verifyTotp(token: string, secret: string): boolean {
    return authenticator.verify({ token, secret });
  }

  async registerCustomer(input: RegisterInput) {
    const existing = await this.prisma.user.findUnique({
      where: { phone: input.phone },
    });
    if (existing) {
      throw new ConflictException('Phone number already registered');
    }

    const passwordHash = await this.hashPassword(input.password);
    const customerRole = await this.prisma.role.findUnique({
      where: { slug: 'customer' },
    });

    const user = await this.prisma.user.create({
      data: {
        name: input.name,
        phone: input.phone,
        email: input.email || null,
        passwordHash,
        marketingConsent: input.marketingConsent,
        isStaff: false,
        userRoles: customerRole
          ? { create: { roleId: customerRole.id } }
          : undefined,
      },
      select: { id: true, name: true, phone: true, email: true, isStaff: true },
    });

    return user;
  }

  async login(input: LoginInput, userAgent?: string, ipAddress?: string) {
    let identifier = input.identifier.trim();
    if (!identifier.includes('@')) {
      try {
        identifier = normalizeBdPhone(identifier);
      } catch {
        throw new UnauthorizedException('Invalid credentials');
      }
    }

    const user = await this.prisma.user.findFirst({
      where: identifier.includes('@')
        ? { email: identifier, deletedAt: null }
        : { phone: identifier, deletedAt: null },
      include: {
        userRoles: { include: { role: true } },
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const validPassword = await this.verifyPassword(user.passwordHash, input.password);
    if (!validPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.isStaff && user.totpEnabled) {
      if (!input.totpCode || !user.totpSecretEnc) {
        throw new BadRequestException('TOTP_REQUIRED');
      }
      if (!this.verifyTotp(input.totpCode, user.totpSecretEnc)) {
        throw new UnauthorizedException('Invalid 2FA code');
      }
    }

    const refreshToken = randomBytes(48).toString('hex');
    const refreshTokenHash = this.hashToken(refreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await this.prisma.session.create({
      data: {
        userId: user.id,
        refreshTokenHash,
        userAgent,
        ipAddress,
        expiresAt,
      },
    });

    return {
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        isStaff: user.isStaff,
        roles: user.userRoles.map((ur) => ur.role.slug),
      },
    };
  }

  async logout(refreshToken: string) {
    const hash = this.hashToken(refreshToken);
    await this.prisma.session.updateMany({
      where: { refreshTokenHash: hash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
