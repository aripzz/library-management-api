// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');
  
  // Menerapkan Global Validation Pipe (Best Practice Error Handling)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, 
      forbidNonWhitelisted: true, 
      transform: true, // Otomatis mengubah tipe data
    }),
  );
  
  await app.listen(process.env.PORT || 3000);
}
bootstrap();