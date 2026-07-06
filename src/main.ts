import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpExceptionFilter } from './common/filters';
import { ResponseInterceptor } from './common/interceptors';
import { setupSwagger } from './config';
import helmet from 'helmet';
import compression from 'compression';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  app.setGlobalPrefix('api');
  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.disable('x-powered-by');

app.use(helmet());

app.use(compression());

app.enableCors({
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
  ],
  credentials: true,
  methods: [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS',
  ],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'x-request-id',
  ],
});

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidUnknownValues: true,
    }),
  );
  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );
  app.useGlobalInterceptors(
    new ResponseInterceptor(),
  );
  setupSwagger(app);
  await app.listen(configService.get<number>('app.port') || 3000);

  console.log(
    `🚀 Pixora API running at http://localhost:${configService.get<number>('app.port')}/api/v1`,
  );
}


bootstrap();