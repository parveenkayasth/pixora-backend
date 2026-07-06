import {
  Injectable,
  OnModuleInit,
  BadRequestException,
} from '@nestjs/common';

import { IImageProcessor } from '../interfaces/image-processor.interface';

import { ResizeProcessor } from './transform/resize.processor';
import { CropProcessor } from './transform/crop.processor';

import { CompressProcessor } from './optimize/compress.processor';
import { ConvertProcessor } from './optimize/convert.processor';

@Injectable()
export class ProcessorFactory implements OnModuleInit {
  private readonly processors = new Map<
    string,
    IImageProcessor
  >();

  constructor(
    private readonly resize: ResizeProcessor,
    private readonly compress: CompressProcessor,
    private readonly convert: ConvertProcessor,
    private readonly crop: CropProcessor,
  ) {}

  onModuleInit(): void {
    this.register(this.resize);
    this.register(this.compress);
    this.register(this.convert);
    this.register(this.crop);
  }

  private register(
    processor: IImageProcessor,
  ): void {
    this.processors.set(
      processor.type,
      processor,
    );
  }

  get(
    type: string,
  ): IImageProcessor {
    const processor =
      this.processors.get(type);

    if (!processor) {
      throw new BadRequestException(
        `Processor '${type}' not found`,
      );
    }

    return processor;
  }

  getSupportedProcessors(): string[] {
    return [...this.processors.keys()];
  }
}