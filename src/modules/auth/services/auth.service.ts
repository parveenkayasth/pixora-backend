import {
    ConflictException,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  
  import { UserService } from '../../users/services/user.service';
  import { PasswordService } from './password.service';
  import { JwtService } from './jwt.service';
  import { AuthRepository } from '../repositories/auth.repository';
  
  import { RegisterDto } from '../dto/register.dto';
  import { LoginDto } from '../dto/login.dto';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly userService: UserService,
      private readonly passwordService: PasswordService,
      private readonly jwtService: JwtService,
      private readonly authRepository: AuthRepository,
    ) {}
  
    async register(registerDto: RegisterDto) {
      const exists = await this.userService.emailExists(
        registerDto.email,
      );
  
      if (exists) {
        throw new ConflictException(
          'Email already registered.',
        );
      }
  
      const hashedPassword =
        await this.passwordService.hash(
          registerDto.password,
        );
  
      const user = await this.userService.create({
        firstName: registerDto.firstName,
        lastName: registerDto.lastName,
        email: registerDto.email.toLowerCase(),
        password: hashedPassword,
      });
  
      const payload = {
        sub: user.id,
        email: user.email,
        role: user.role,
      };
  
      const accessToken =
        await this.jwtService.generateAccessToken(
          payload,
        );
  
      const refreshToken =
        await this.jwtService.generateRefreshToken(
          payload,
        );
  
      await this.authRepository.create({
        userId: user._id,
        token: refreshToken,
        expiresAt: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000,
        ),
      });
  
      return {
        user,
        accessToken,
        refreshToken,
      };
    }
  
    async login(loginDto: LoginDto) {
      const user =
        await this.userService.getByEmail(
          loginDto.email,
        );
  
      if (!user) {
        throw new UnauthorizedException(
          'Invalid email or password.',
        );
      }
  
      const isPasswordValid =
        await this.passwordService.compare(
          loginDto.password,
          user.password,
        );
  
      if (!isPasswordValid) {
        throw new UnauthorizedException(
          'Invalid email or password.',
        );
      }
  
      const payload = {
        sub: user.id,
        email: user.email,
        role: user.role,
      };
  
      const accessToken =
        await this.jwtService.generateAccessToken(
          payload,
        );
  
      const refreshToken =
        await this.jwtService.generateRefreshToken(
          payload,
        );
  
      await this.userService.updateLastLogin(
        user.id,
      );
  
      await this.authRepository.create({
        userId: user._id,
        token: refreshToken,
        expiresAt: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000,
        ),
      });
  
      return {
        user,
        accessToken,
        refreshToken,
      };
    }
  
    async logout(refreshToken: string) {
      await this.authRepository.revoke(refreshToken);
  
      return {
        message: 'Logged out successfully.',
      };
    }
  
    async logoutAll(userId: string) {
      await this.authRepository.revokeAll(userId);
  
      return {
        message: 'Logged out from all devices.',
      };
    }

    async refreshToken(
        token: string,
      ) {
        const refreshToken =
          await this.authRepository.findByToken(token);
      
        if (!refreshToken) {
          throw new UnauthorizedException(
            'Invalid refresh token',
          );
        }
      
        const payload =
          await this.jwtService.verifyRefreshToken(token);
      
        const accessToken =
          await this.jwtService.generateAccessToken({
            sub: payload.sub,
            email: payload.email,
            role: payload.role,
          });
      
        return {
          accessToken,
        };
      }
  }