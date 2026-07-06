import {
    Injectable,
    NestMiddleware,
  } from '@nestjs/common';
  import { NextFunction, Response } from 'express';
  

  import { LoggerService } from '../logger/logger.service';
  import { IRequest } from '../interfaces/request.interface';
  
  @Injectable()
  export class LoggerMiddleware implements NestMiddleware {
    constructor(
      private readonly logger: LoggerService,
    ) {}
  
    use(
      req: IRequest,
      res: Response,
      next: NextFunction,
    ): void {
      req.startTime = Date.now();
  
      this.logger.log(
        `[${req.requestId}] --> ${req.method} ${req.originalUrl}`,
        LoggerMiddleware.name,
      );
  
      res.on('finish', () => {
        const duration = Date.now() - req.startTime;
  
        this.logger.log(
          `[${req.requestId}] <-- ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
          LoggerMiddleware.name,
        );
      });
  
      next();
    }
  }