import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
// Decorator ini digunakan di Controller untuk menentukan peran yang diizinkan
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);