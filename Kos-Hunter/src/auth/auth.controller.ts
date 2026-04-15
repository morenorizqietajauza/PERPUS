import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // ======================
  // REGISTER
  // ======================
  @Post('register')
  async register(
    @Body()
    body: {
      name: string;
      email: string;
      password: string;
      role: 'SOCIETY' | 'OWNER';    
    },
  ) {
    return this.authService.register(body);
  }

  // ======================
  // LOGIN
  // ======================
  @Post('login')
  async login(
    @Body()
    body: {
      email: string;
      password: string;
    },
  ) {
    return this.authService.login(body);
  }

  // ======================
  // PROFILE (Protected)
  // ======================
  @Get('profile')
  getProfile(@Request() req) {
    return {
      message: 'Data profile berhasil diambil',
      user: req.user,
    };
  }
}