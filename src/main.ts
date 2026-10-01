import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: false });

  // Prefijo global para TODAS las rutas
  app.setGlobalPrefix('api', {
    exclude: ['/'], // Excluir la ruta raíz si la necesitas
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  // Puerto extra local 9001
  app.enableCors({
    origin: [
      'https://peaje.andariego.cu',
      'http://localhost:9000',
      'http://localhost:9001',
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, //Add
  });

  const config = new DocumentBuilder()
    .setTitle('Vialidad Peaje API')
    .setDescription('The Vialidad Peaje API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  await app.listen(process.env.PORT ?? 3030);
}
void bootstrap();
