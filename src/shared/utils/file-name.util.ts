import { randomUUID } from 'crypto';
import { extname } from 'path';

export class FileNameUtil {
  static processed(
    originalName: string,
  ): string {
    const extension = extname(originalName);

    return `${randomUUID()}${extension}`;
  }
}