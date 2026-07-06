import {
    ConsoleLogger,
    Injectable,
    Scope,
  } from '@nestjs/common';
  import { ILogger } from './logger.interface';
  import { LOGGER_CONTEXT } from './logger.constants';
  
  @Injectable({
    scope: Scope.TRANSIENT,
  })
  export class LoggerService
    extends ConsoleLogger
    implements ILogger
  {
    constructor() {
      super(LOGGER_CONTEXT);
    }
  
    override log(message: string, context?: string): void {
      super.log(message, context);
    }
  
    override error(
      message: string,
      trace?: string,
      context?: string,
    ): void {
      super.error(message, trace, context);
    }
  
    override warn(message: string, context?: string): void {
      super.warn(message, context);
    }
  
    override debug(message: string, context?: string): void {
      super.debug(message, context);
    }
  
    override verbose(message: string, context?: string): void {
      super.verbose(message, context);
    }
  }