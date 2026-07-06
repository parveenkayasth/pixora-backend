import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class ResizeProcessor implements IImageProcessor {
  readonly type = 'resize';

  async process(
    buffer: Buffer,
    options: Record<string, any>,
  ): Promise<Buffer> {
    return sharp(buffer)
      .resize({
        width: options.width,
        height: options.height,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .toBuffer();
  }
}