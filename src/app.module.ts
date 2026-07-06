import { Module , MiddlewareConsumer,NestModule} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { configuration, validationSchema } from './config';
import { DatabaseModule } from './database/database.module';
import { LoggerModule } from './common/logger/logger.module';
import { HealthModule } from './health/health.module';
import { RequestIdMiddleware } from './common/middleware/request-id.middleware';

import { AuthModule } from './modules/auth/auth.module';
import { ImageModule } from './modules/images/image.module';
import {StorageModule} from './modules/storage/storage.module'; 

import { LoggerMiddleware } from './common/logger/logger.middleware';
@Module({
  imports: [
    
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema,
      
      envFilePath: [
        `.env.${process.env.NODE_ENV || 'development'}`,
        '.env',
      ],

    }),
    

    DatabaseModule,
    LoggerModule,
    HealthModule,
    AuthModule,
    StorageModule,
    ImageModule

  ],
})
export class AppModule implements NestModule {
  configure(
    consumer: MiddlewareConsumer,
  ) {
    consumer
      .apply(
        RequestIdMiddleware,
        LoggerMiddleware,
      )
      .forRoutes('*');

      
  }
}