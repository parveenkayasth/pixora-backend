import { Module } from '@nestjs/common';

import { StorageService } from './services/storage.service';
import { LocalStorageProvider } from './providers/local/local-storage.provider';

@Module({
  providers: [
    StorageService,
    LocalStorageProvider,
  ],
  exports: [
    StorageService,
  ],
})
export class StorageModule {}