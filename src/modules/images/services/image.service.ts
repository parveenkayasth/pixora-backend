import { Injectable,NotFoundException } from '@nestjs/common';
import { extname } from 'path';
import { randomUUID } from 'crypto';
import sharp from 'sharp';

import { StorageService } from '../../storage/services/storage.service';
import { ImageRepository } from '../repositories/image.repository';
import { ResizeImageDto } from '../dto/resize-image.dto';
import {ResizeProcessor} from '../processors/transform/resize.processor';
import { ImageStatus } from '../enum/image-status.enum';

@Injectable()
export class ImageService {
  constructor(
    private readonly storageService: StorageService,
    private readonly imageRepository: ImageRepository,
    private readonly resizeProcessor: ResizeProcessor
  ) {}

  async upload(
    file: Express.Multer.File,
  ) {
    const extension = extname(
      file.originalname,
    ).replace('.', '');

    const filename = `${randomUUID()}.${extension}`;

    const metadata = await sharp(
      file.buffer,
    ).metadata();

    const uploaded =
      await this.storageService.upload({
        folder: 'original',
        filename,
        mimeType: file.mimetype,
        buffer: file.buffer,
      });

    return this.imageRepository.create({
      originalName: file.originalname,
      filename,
      extension,
      mimeType: file.mimetype,
      size: file.size,
      width: metadata.width || 0,
      height: metadata.height || 0,
      storageKey: uploaded.key,
      url: uploaded.url,
    });
  }

  async findAll() {
    return this.imageRepository.findAll();
  }
  async resize(
    dto: ResizeImageDto,
  ) {
    const image =
      await this.imageRepository.findById(
        dto.imageId,
      );
  
    if (!image) {
      throw new NotFoundException(
        'Image not found',
      );
    }
  
    const buffer =
      await this.storageService.read(
        image.storageKey,
      );
  
      const resized = await this.resizeProcessor.process(
        buffer,
        {
          width: dto.width,
          height: dto.height,
        },
      );
  
    const extension =
      image.extension;
  
    const filename =
      `${randomUUID()}.${extension}`;
  
    const uploaded =
      await this.storageService.upload({
        folder: 'processed',
        filename,
        mimeType: image.mimeType,
        buffer: resized,
      });
  
    const metadata =
      await sharp(resized).metadata();
  
    return this.imageRepository.create({
      originalName: image.originalName,
      filename,
      extension,
      mimeType: image.mimeType,
      size: resized.length,
      width: metadata.width,
      height: metadata.height,
      storageKey: uploaded.key,
      url: uploaded.url,
      status: ImageStatus.ACTIVE,
    });
  }
}