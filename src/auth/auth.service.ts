// src/auth/auth.service.ts
import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}
  
  // Register: data = { email: string, password: string, role: string }
  async register(data: any) {
    // UsersService.create sudah menangani hashing password dan pengecekan email
    const user = await this.usersService.create(data);
    
    // Opsional: Langsung login setelah register
    return this.login({ email: data.email, password: data.password }); 
  }

  // Validasi user (digunakan internal oleh login)
  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    
    if (user && (await bcrypt.compare(pass, user.password))) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...result } = user;
      return result; // Mengembalikan user tanpa password
    }
    return null;
  }

  // Login: credentials = { email: string, password: string }
  async login(credentials: any) {
    const user = await this.validateUser(credentials.email, credentials.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Payload JWT
    const payload = { email: user.email, sub: user.id, role: user.role };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}