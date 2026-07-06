import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class ConvertProcessor implements IImageProcessor {
  readonly type = 'convert';

  async process(
    buffer: Buffer,
    options: Record<string, any>,
  ): Promise<Buffer> {
    switch (options.format) {
      case 'png':
        return sharp(buffer).png().toBuffer();

      case 'webp':
        return sharp(buffer).webp().toBuffer();

      case 'jpeg':
      case 'jpg':
        return sharp(buffer).jpeg().toBuffer();

      case 'avif':
        return sharp(buffer).avif().toBuffer();

      default:
        throw new Error(`Unsupported format: ${options.format}`);
    }
  }
}