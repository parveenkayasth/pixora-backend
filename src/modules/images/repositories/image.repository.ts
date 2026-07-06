import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Image, ImageDocument } from '../schemas/image.schema';

@Injectable()
export class ImageRepository {
  constructor(
    @InjectModel(Image.name)
    private readonly imageModel: Model<ImageDocument>,
  ) {}

  async create(
    payload: Partial<Image>,
  ): Promise<ImageDocument> {
    return this.imageModel.create(payload);
  }

  async findById(
    id: string,
): Promise<ImageDocument | null> {

    return this.imageModel
        .findById(id)
        .exec();
}

  async findAll(): Promise<ImageDocument[]> {
    return this.imageModel
      .find()
      .sort({ createdAt: -1 })
      .exec();
  }

  async delete(
    id: string,
  ): Promise<void> {
    await this.imageModel.deleteOne({
      _id: id,
    });
  }
}