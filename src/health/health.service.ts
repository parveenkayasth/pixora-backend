import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { DatabaseService } from '../database/database.service';

@Injectable()
export class HealthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly databaseService: DatabaseService,
  ) {}

  async getHealth() {
    const database = await this.databaseService.health();

    const memoryUsage = process.memoryUsage();

    return {
      status: 'UP',

      uptime: Number(process.uptime().toFixed(2)),

      application: {
        name: this.configService.getOrThrow<string>('app.name'),
        version: this.configService.getOrThrow<string>('app.version'),
        environment: this.configService.getOrThrow<string>('app.environment'),
      },

      database: {
        status: database.readyState === 1 ? 'UP' : 'DOWN',
        host: database.host,
        name: database.database,
      },

      system: {
        node: process.version,
        platform: process.platform,
        pid: process.pid,

        memory: {
          rss: memoryUsage.rss,
          heapTotal: memoryUsage.heapTotal,
          heapUsed: memoryUsage.heapUsed,
          external: memoryUsage.external,
        },
      },
    };
  }
}