import {
    Controller,
    Get,
    Post,
    UploadedFile,
    UseInterceptors,
    Version,Body
  } from '@nestjs/common';

  import { ResizeImageDto } from '../dto/resize-image.dto';
  
  import { FileInterceptor } from '@nestjs/platform-express';
  
  import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
  
  import { ImageService } from '../services/image.service';
  import { ResizeProcessor } from '../processors/transform/resize.processor';
  
  @ApiTags('Images')
  @Controller({
    path: 'images',
    version: '1',
  })
  export class ImageController {
    constructor(
      private readonly imageService: ImageService,
      private readonly resizeProcessor: ResizeProcessor
    ) {}
  
    @Post('upload')
    @ApiConsumes('multipart/form-data')
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          file: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    })
    @UseInterceptors(FileInterceptor('file'))
    upload(
      @UploadedFile()
      file: Express.Multer.File,
    ) {
      return this.imageService.upload(file);
    }
  
    @Get()
    findAll() {
      return this.imageService.findAll();
    }
    @Post('resize')
@ApiConsumes('application/json')
async resize(
  @Body() dto: ResizeImageDto,
) {
  return this.imageService.resize(dto);
}
  }