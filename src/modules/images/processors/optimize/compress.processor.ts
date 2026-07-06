import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class CompressProcessor implements IImageProcessor {
  readonly type = 'compress';

  async process(
    buffer: Buffer,
    options: Record<string, any>,
  ): Promise<Buffer> {
    return sharp(buffer)
      .jpeg({
        quality: options.quality ?? 80,
      })
      .toBuffer();
  }
}