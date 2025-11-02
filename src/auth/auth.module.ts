// src/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { AuthController } from './auth.controller';

// PERBAIKAN: Mengubah sumber import StringValue dari 'jsonwebtoken' menjadi 'ms'
import type { StringValue } from 'ms'; 

@Module({
  imports: [
    UsersModule,
    PassportModule,
    // Konfigurasi JWT (secret dan expiry)
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET')!, 
        signOptions: { 
            // Menggunakan Type Assertion yang sama dengan tipe yang benar
            expiresIn: config.get<string>('JWT_EXPIRATION_TIME')! as StringValue, 
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtStrategy],
})
export class AuthModule {}