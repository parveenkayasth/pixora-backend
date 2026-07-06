import { Injectable } from '@nestjs/common';
import { Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';

@Injectable()
export class DatabaseService {
  constructor(
    @InjectConnection()
    private readonly connection: Connection,
  ) {}

  getConnection(): Connection {
    return this.connection;
  }

  async health() {
    return {
      readyState: this.connection.readyState,
      host: this.connection.host,
      database: this.connection.name,
    };
  }
}