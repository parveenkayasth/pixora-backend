import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

import { IImageProcessor } from '../../interfaces/image-processor.interface';

@Injectable()
export class ResizeProcessor implements IImageProcessor {
  readonly type = 'resize';

  async process(
    buffer: Buffer,
    options: Record<string, unknown>,
  ): Promise<Buffer> {
    return sharp(buffer)
      .resize({
        width: options.width as number,
        height: options.height as number,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .toBuffer();
  }
}