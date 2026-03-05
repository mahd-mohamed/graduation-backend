import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable global validation
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  app.enableCors();

  // Serve static files from exams folder
  app.use('/exams', express.static(join(process.cwd(), 'exams')));

  await app.listen(process.env.PORT ?? 3000, () => {
    console.log(`Server is running on port http://localhost:${process.env.PORT ?? 3000}`);
  });
}
bootstrap();
