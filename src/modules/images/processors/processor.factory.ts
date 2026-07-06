import { Injectable } from '@nestjs/common';

import { ResizeProcessor } from './transform/resize.processor';
import { CompressProcessor } from './optimize/compress.processor';
import { ConvertProcessor } from './optimize/convert.processor';
import { CropProcessor } from './transform/crop.processor';

@Injectable()
export class ProcessorFactory {
  constructor(
    private readonly resize: ResizeProcessor,
    private readonly compress: CompressProcessor,
    private readonly convert: ConvertProcessor,
    private readonly crop: CropProcessor,
  ) {}

  get(type: string) {
    const processors = {
      resize: this.resize,
      compress: this.compress,
      convert: this.convert,
      crop: this.crop,
    };

    return processors[type];
  }
}