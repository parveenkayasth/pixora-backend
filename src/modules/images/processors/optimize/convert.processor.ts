import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class ConvertProcessor
  implements IImageProcessor
{
  readonly type = 'convert';

  async process(
    buffer: Buffer,
    options: Record<string, unknown>,
  ): Promise<Buffer> {
    const format = options.format as string;

    switch (format) {
      case 'png':
        return sharp(buffer).png().toBuffer();

      case 'webp':
        return sharp(buffer).webp().toBuffer();

      case 'jpeg':
      case 'jpg':
      default:
        return sharp(buffer).jpeg().toBuffer();
    }
  }
}