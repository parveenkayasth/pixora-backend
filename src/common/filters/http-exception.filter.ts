import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
  } from '@nestjs/common';
  import { Request, Response } from 'express';
  
  @Catch()
  export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost): void {
      const ctx = host.switchToHttp();
  
      const request = ctx.getRequest<Request>();
      const response = ctx.getResponse<Response>();
  
      let status = HttpStatus.INTERNAL_SERVER_ERROR;
      let message: string | string[] = 'Internal server error';
      let errors: unknown = null;
  
      if (exception instanceof HttpException) {
        status = exception.getStatus();
  
        const exceptionResponse = exception.getResponse();
  
        if (typeof exceptionResponse === 'string') {
          message = exceptionResponse;
        } else if (typeof exceptionResponse === 'object') {
          const responseBody = exceptionResponse as Record<string, any>;
  
          message = responseBody.message ?? exception.message;
          errors = responseBody.errors ?? null;
        }
      }
  
      response.status(status).json({
        success: false,
        statusCode: status,
        message,
        errors,
        path: request.originalUrl,
        method: request.method,
        timestamp: new Date().toISOString(),
      });
    }
  }