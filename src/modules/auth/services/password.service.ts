import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { AUTH_CONSTANTS } from '../constants/auth.constants';

@Injectable()
export class PasswordService {
  /**
   * Hash plain password
   */
  async hash(password: string): Promise<string> {
    return bcrypt.hash(
      password,
      AUTH_CONSTANTS.PASSWORD_SALT_ROUNDS,
    );
  }

  /**
   * Compare plain password with hashed password
   */
  async compare(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(
      plainPassword,
      hashedPassword,
    );
  }

  /**
   * Generate temporary random password
   */
  generateRandomPassword(length = 12): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@$!%*?&';

    let password = '';

    for (let i = 0; i < length; i++) {
      password += chars.charAt(
        Math.floor(Math.random() * chars.length),
      );
    }

    return password;
  }

  /**
   * Password policy validation
   */
  validate(password: string): boolean {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    return regex.test(password);
  }
}