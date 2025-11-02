// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';
import { BullModule } from '@nestjs/bull';
import { UsersModule } from './users/users.module';
import { BorrowingsModule } from './borrowings/borrowings.module';
import { BooksModule } from './books/books.module';
import { AuthorsModule } from './authors/authors.module';
import { AuthModule } from './auth/auth.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    HttpModule.register({
        timeout: 10000, // Timeout 10 detik
        maxRedirects: 5, 
    }),
    // 1. Konfigurasi
    ConfigModule.forRoot({ isGlobal: true }),
    // 2. Database (PostgreSQL & TypeORM)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('POSTGRES_HOST'),
        port: config.get<number>('POSTGRES_PORT'),
        username: config.get<string>('POSTGRES_USER'),
        password: config.get<string>('POSTGRES_PASSWORD'),
        database: config.get<string>('POSTGRES_DB'),
        // Perlu menambahkan entities/migrations di tahap selanjutnya
        autoLoadEntities: true, 
        synchronize: true, // HANYA untuk development
      }),
    }),
    // 3. Caching (Redis)
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        store: redisStore,
        host: config.get<string>('REDIS_HOST'),
        port: config.get<number>('REDIS_PORT'),
      }),
    }),
    // 4. Queue (Bull/Redis)
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        redis: {
          host: config.get<string>('REDIS_HOST'),
          port: config.get<number>('REDIS_PORT'),
        },
      }),
    }),
    // Modul Proyek akan ditambahkan di sini (contoh: AuthModule, UsersModule, dll.)
    UsersModule,
    BorrowingsModule,
    BooksModule,
    AuthorsModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}