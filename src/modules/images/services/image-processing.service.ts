import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { ProcessorFactory } from '../processors/processor.factory';
import { ImageOperationDto } from '../dto/process-image.dto';

@Injectable()
export class ImageProcessingService {
  constructor(
    private readonly processorFactory: ProcessorFactory,
  ) {}

  async process(
    buffer: Buffer,
    operations: ImageOperationDto[],
  ): Promise<Buffer> {
    let output = buffer;

    for (const operation of operations) {
      const processor = this.processorFactory.get(
        operation.type,
      );

      if (!processor) {
        throw new BadRequestException(
          `Unsupported operation: ${operation.type}`,
        );
      }

      output = await processor.process(
        output,
        operation.options ?? {},
      );
    }

    return output;
  }
}