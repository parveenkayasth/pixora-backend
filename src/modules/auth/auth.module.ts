import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';

import { UserModule } from '../users/user.module';

import { PasswordService } from './services/password.service';
import { JwtService } from './services/jwt.service';
import { AuthRepository } from './repositories/auth.repository';
import { AuthService } from './services/auth.service';
import { PassportModule } from '@nestjs/passport';

import { JwtStrategy } from './strategies/jwt.strategy';

import { JwtAuthGuard } from './guards/jwt-auth.guard';


import { AuthController } from './controllers/auth.controller';


import { CurrentUser } from './decorators/current-user.decorator';

import {
  RefreshToken,
  RefreshTokenSchema,
} from './schemas/refresh-token.schema';

@Module({
    imports: [
        PassportModule.register({
          defaultStrategy: 'jwt',
        }),
    
        JwtModule.register({}),
    
        MongooseModule.forFeature([
          {
            name: RefreshToken.name,
            schema: RefreshTokenSchema,
          },
        ]),
    
        UserModule,
      ],
      controllers: [
        AuthController,
      ],
      providers: [
        PasswordService,
        JwtService,
        AuthService,
        AuthRepository,
        JwtStrategy,
      ],
    
      exports: [
        AuthService,
        PasswordService,
        JwtService,
      ],
})
export class AuthModule {}