import {
    Body,
    Controller,
    Get,
    Post,
    UseGuards,
    Version,
  } from '@nestjs/common';
  
  import { AuthService } from '../services/auth.service';
  
  import { RegisterDto } from '../dto/register.dto';
  import { LoginDto } from '../dto/login.dto';
  import { RefreshTokenDto } from '../dto/refresh-token.dto';
  
  import { JwtAuthGuard } from '../guards/jwt-auth.guard';
  import { CurrentUser } from '../decorators/current-user.decorator';
  
  @Controller({
    path: 'auth',
    version: '1',
  })
  export class AuthController {
    constructor(
      private readonly authService: AuthService,
    ) {}
  
    @Post('register')
    async register(
      @Body() dto: RegisterDto,
    ) {
      return this.authService.register(dto);
    }
  
    @Post('login')
    async login(
      @Body() dto: LoginDto,
    ) {
      return this.authService.login(dto);
    }
  
    @Post('refresh-token')
    async refreshToken(
      @Body() dto: RefreshTokenDto,
    ) {
      return this.authService.refreshToken(
        dto.refreshToken,
      );
    }
  
    @Post('logout')
    async logout(
      @Body() dto: RefreshTokenDto,
    ) {
      return this.authService.logout(
        dto.refreshToken,
      );
    }
  
    @UseGuards(JwtAuthGuard)
    @Get('me')
    async me(
      @CurrentUser() user: any,
    ) {
      return user;
    }
  }