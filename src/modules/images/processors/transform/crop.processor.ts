import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class CropProcessor implements IImageProcessor {
  readonly type = 'crop';

  async process(
    buffer: Buffer,
    options: Record<string, unknown>,
  ): Promise<Buffer> {
    return sharp(buffer)
      .extract({
        left: options.left as number,
        top: options.top as number,
        width: options.width as number,
        height: options.height as number,
      })
      .toBuffer();
  }
}