import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { ImageStatus } from '../enum/image-status.enum';
import { ImageType } from '../enum/image-type.enum';

export type ImageDocument = HydratedDocument<Image>;

@Schema({
  collection: 'images',
  timestamps: true,
  versionKey: false,
})
export class Image {
  @Prop({
    type: Types.ObjectId,
    ref: 'Image',
    default: null,
    index: true,
  })
  parentImageId?: Types.ObjectId;

  @Prop({
    type: String,
    enum: ImageType,
    default: ImageType.ORIGINAL,
    index: true,
  })
  imageType: ImageType;

  @Prop({
    type: [String],
    default: [],
  })
  operations: string[];

  @Prop({
    required: true,
    trim: true,
  })
  originalName: string;

  @Prop({
    required: true,
    trim: true,
  })
  filename: string;

  @Prop({
    required: true,
  })
  mimeType: string;

  @Prop({
    required: true,
  })
  extension: string;

  @Prop({
    required: true,
    min: 0,
  })
  size: number;

  @Prop({
    required: true,
    min: 0,
  })
  width: number;

  @Prop({
    required: true,
    min: 0,
  })
  height: number;

  @Prop({
    type: String,
    enum: ImageStatus,
    default: ImageStatus.ACTIVE,
    index: true,
  })
  status: ImageStatus;

  @Prop({
    required: true,
    unique: true,
    trim: true,
  })
  storageKey: string;

  @Prop({
    required: true,
    trim: true,
  })
  url: string;

  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    default: null,
    index: true,
  })
  createdBy?: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: 'Job',
    default: null,
    index: true,
  })
  processingJobId?: Types.ObjectId;
}

export const ImageSchema = SchemaFactory.createForClass(Image);

/*
|--------------------------------------------------------------------------
| Compound Indexes Only
|--------------------------------------------------------------------------
*/

ImageSchema.index({
  createdBy: 1,
  createdAt: -1,
});