import {
    Injectable,
    NestMiddleware,
  } from '@nestjs/common';
  import { randomUUID } from 'crypto';
  import { Request, Response, NextFunction } from 'express';
  
  @Injectable()
  export class RequestIdMiddleware implements NestMiddleware {
    use(
      req: Request,
      res: Response,
      next: NextFunction,
    ): void {
      const requestId = randomUUID();
  
      req['requestId'] = requestId;
  
      res.setHeader('x-request-id', requestId);
  
      next();
    }
  }