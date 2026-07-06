import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class CropProcessor implements IImageProcessor {
  readonly type = 'crop';

  async process(
    buffer: Buffer,
    options: Record<string, any>,
  ): Promise<Buffer> {
    return sharp(buffer)
      .extract({
        left: options.left,
        top: options.top,
        width: options.width,
        height: options.height,
      })
      .toBuffer();
  }
}