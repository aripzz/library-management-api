import { Controller, Post, Body, HttpCode, HttpStatus, UseGuards, Get, Request, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
// DTO IMPORTS DIHILANGKAN
import { JwtAuthGuard } from './jwt-auth.guard'; 
import { RolesGuard } from './roles.guard'; 
import { Roles } from './roles.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // =============================================================
  // 1. ENDPOINT PENDAFTARAN (REGISTER)
  // =============================================================
  @Post('register')
  // Menggunakan 'any' atau objek eksplisit di Body() menggantikan DTO
  async register(@Body() userData: any) { 
    // Catatan: Karena tidak menggunakan DTO, validasi sederhana dilakukan manual:
    if (!userData.email || !userData.password) {
        throw new UnauthorizedException('Email and password are required for registration.');
    }
      
    // AuthService harus memiliki logic untuk menangani data 'any' ini
    return this.authService.register(userData); 
  }

  // =============================================================
  // 2. ENDPOINT MASUK (LOGIN)
  // =============================================================
  @HttpCode(HttpStatus.OK) 
  @Post('login')
  // Menggunakan 'any' atau objek eksplisit di Body() menggantikan DTO
  async login(@Body() credentials: any) {
    // Catatan: Validasi input (misalnya format email) tidak otomatis
    if (!credentials.email || !credentials.password) {
        throw new UnauthorizedException('Email and password are required for login.');
    }
      
    // AuthService akan memvalidasi user dan membuat JWT token
    return this.authService.login(credentials);
  }
  
  // =============================================================
  // 3. ENDPOINT PROFIL (TESTING JWT)
  // =============================================================
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'member') 
  @Get('profile')
  getProfile(@Request() req: any) {
    // Mengembalikan data user yang ditambahkan ke request oleh JwtStrategy
    return req.user;
  }
}