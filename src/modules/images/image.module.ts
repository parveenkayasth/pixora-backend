import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { StorageModule } from '../storage/storage.module';

import { ImageController } from './controllers/image.controller';
import { ImageService } from './services/image.service';
import { ImageProcessingService } from './services/image-processing.service';
import { ImageRepository } from './repositories/image.repository';

import {
  Image,
  ImageSchema,
} from './schemas/image.schema';

import { ProcessorFactory } from './processors/processor.factory';

import { ResizeProcessor } from './processors/transform/resize.processor';
import { CropProcessor } from './processors/transform/crop.processor';

import { CompressProcessor } from './processors/optimize/compress.processor';
import { ConvertProcessor } from './processors/optimize/convert.processor';

@Module({
  imports: [
    StorageModule,
    MongooseModule.forFeature([
      {
        name: Image.name,
        schema: ImageSchema,
      },
    ]),
  ],
  controllers: [ImageController],
  providers: [
    ImageService,
    ImageProcessingService,
    ImageRepository,

    ProcessorFactory,

    ResizeProcessor,
    CompressProcessor,
    ConvertProcessor,
    CropProcessor,
  ],
  exports: [
    ImageService,
    ImageProcessingService,
  ],
})
export class ImageModule {}