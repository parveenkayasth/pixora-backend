import { Injectable } from '@nestjs/common';
import * as fs from 'fs-extra';
import * as path from 'path';

import {
  StorageProvider,
  UploadFileOptions,
  UploadedFile,
} from '../../interfaces/storage-provider.interface';

@Injectable()
export class LocalStorageProvider
  implements StorageProvider
{
  private readonly uploadRoot = path.join(
    process.cwd(),
    'uploads',
  );

  async upload(
    options: UploadFileOptions,
  ): Promise<UploadedFile> {
    const folder = path.join(
      this.uploadRoot,
      options.folder,
    );

    await fs.ensureDir(folder);

    const filePath = path.join(
      folder,
      options.filename,
    );

    await fs.writeFile(
      filePath,
      options.buffer,
    );

    return {
      key: `${options.folder}/${options.filename}`,
      filename: options.filename,
      url: `/uploads/${options.folder}/${options.filename}`,
      size: options.buffer.length,
      mimeType: options.mimeType,
    };
  }

  async delete(
    key: string,
  ): Promise<void> {
    const filePath = path.join(
      this.uploadRoot,
      key,
    );

    if (await fs.pathExists(filePath)) {
      await fs.remove(filePath);
    }
  }

  async exists(
    key: string,
  ): Promise<boolean> {
    return fs.pathExists(
      path.join(this.uploadRoot, key),
    );
  }

  async getUrl(
    key: string,
  ): Promise<string> {
    return `/uploads/${key}`;
  }

  async copy(
    source: string,
    destination: string,
  ): Promise<void> {
    await fs.copy(
      path.join(this.uploadRoot, source),
      path.join(this.uploadRoot, destination),
    );
  }

  async move(
    source: string,
    destination: string,
  ): Promise<void> {
    await fs.move(
      path.join(this.uploadRoot, source),
      path.join(this.uploadRoot, destination),
      {
        overwrite: true,
      },
    );
  }
}