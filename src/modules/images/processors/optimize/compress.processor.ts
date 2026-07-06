import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class CompressProcessor
  implements IImageProcessor
{
  readonly type = 'compress';

  async process(
    buffer: Buffer,
    options: Record<string, unknown>,
  ): Promise<Buffer> {
    return sharp(buffer)
      .jpeg({
        quality: (options.quality as number) ?? 80,
      })
      .toBuffer();
  }
}