import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MongoService {
  private readonly logger = new Logger(MongoService.name);

  connected() {
    this.logger.log('MongoDB Connected');
  }

  disconnected() {
    this.logger.warn('MongoDB Disconnected');
  }
}