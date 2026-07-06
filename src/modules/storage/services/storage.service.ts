import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
import { ResizeImageDto } from '../../images/dto/resize-image.dto';

import { LocalStorageProvider } from '../providers/local/local-storage.provider';

@Injectable()
export class StorageService {
  constructor(
    private readonly provider: LocalStorageProvider,
  ) {}

  upload(options: any) {
    return this.provider.upload(options);
  }

  delete(key: string) {
    return this.provider.delete(key);
  }

  exists(key: string) {
    return this.provider.exists(key);
  }

  getUrl(key: string) {
    return this.provider.getUrl(key);
  }

  copy(
    source: string,
    destination: string,
  ) {
    return this.provider.copy(
      source,
      destination,
    );
  }

  move(
    source: string,
    destination: string,
  ) {
    return this.provider.move(
      source,
      destination,
    );
  }
  async read(
    key: string,
): Promise<Buffer> {

    return fs.readFile(
        path.join(
            process.cwd(),
            'uploads',
            key,
        ),
    );
}
async saveProcessed(
    filename: string,
    buffer: Buffer,
    mimeType: string,
) {

    return this.upload({

        folder:'processed',

        filename,

        buffer,

        mimeType,

    });

}

async resize(
    dto: ResizeImageDto,
) {

}
}