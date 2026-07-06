import { Injectable } from '@nestjs/common';

import { IImageProcessor } from '../interfaces/image-processor.interface';

@Injectable()
export class ProcessorRegistry {
  private readonly processors =
    new Map<string, IImageProcessor>();

  register(
    processor: IImageProcessor,
  ) {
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
      throw new Error(
        `Processor ${type} not found`,
      );
    }

    return processor;
  }
}