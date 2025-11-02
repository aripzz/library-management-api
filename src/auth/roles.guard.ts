// src/auth/roles.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Ambil peran yang dibutuhkan dari metadata endpoint (@Roles())
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(), // Ambil dari method (@Post(), @Get(), dsb.)
      context.getClass(),   // Ambil dari class (@Controller())
    ]);

    if (!requiredRoles) {
      return true; // Jika tidak ada peran yang disyaratkan, izinkan
    }

    // 2. Dapatkan data pengguna dari request (disediakan oleh JwtAuthGuard)
    const { user } = context.switchToHttp().getRequest();
    
    if (!user) {
        return false; // Jika user tidak ada setelah AuthGuard (seharusnya tidak terjadi)
    }
    
    // 3. Periksa apakah peran pengguna (user.role) termasuk dalam requiredRoles
    // user.role adalah 'admin', 'member'
    return requiredRoles.some((role) => user.role === role);
  }
}