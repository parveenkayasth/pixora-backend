import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { StorageModule } from '../storage/storage.module';

import { ImageController } from './controllers/image.controller';
import { ImageService } from './services/image.service';
import { ImageRepository } from './repositories/image.repository';


import {
  Image,
  ImageSchema,
} from './schemas/image.schema';

import { ImageProcessingService } from './services/image-processing.service';

import { ProcessorFactory } from './processors/processor.factory';
import { ResizeProcessor } from './processors/transform/resize.processor';
import { CompressProcessor } from './processors/optimize/compress.processor';
import { ConvertProcessor } from './processors/optimize/convert.processor';
import { CropProcessor } from './processors/transform/crop.processor';
import {ProcessorRegistry} from './processors/processor.registry';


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

    ResizeProcessor,
    CompressProcessor,
    ConvertProcessor,
    CropProcessor,

    ProcessorFactory,
    ImageService,

ImageProcessingService,

ProcessorRegistry,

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
export class ImageModule {

    constructor(

        private readonly registry: ProcessorRegistry,
        
        private readonly resize: ResizeProcessor,
        
        private readonly compress: CompressProcessor,
        
        private readonly convert: ConvertProcessor,
        
        private readonly crop: CropProcessor,
        
        ){}

        onModuleInit(){

            this.registry.register(this.resize);
            
            this.registry.register(this.compress);
            
            this.registry.register(this.convert);
            
            this.registry.register(this.crop);
            
            }
}