import { Global, Module } from '@nestjs/common';
import { MongoModule } from './mongo/mongo.module';
import { DatabaseService } from './database.service';

@Global()
@Module({
  imports: [MongoModule],
  providers: [DatabaseService],
  exports: [
    DatabaseService,
    MongoModule,
  ],
})
export class DatabaseModule {}