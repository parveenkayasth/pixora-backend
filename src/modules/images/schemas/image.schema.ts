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
    index: true,
  })
  originalName: string;

  @Prop({
    required: true,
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
  })
  size: number;

  @Prop({
    required: true,
  })
  width: number;

  @Prop({
    required: true,
  })
  height: number;

  @Prop({
    enum: ImageStatus,
    default: ImageStatus.ACTIVE,
    index: true,
  })
  status: ImageStatus;

  @Prop({
    required: true,
    unique: true,
  })
  storageKey: string;

  @Prop({
    required: true,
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
| Indexes
|--------------------------------------------------------------------------
*/

ImageSchema.index({
  createdBy: 1,
  createdAt: -1,
});

ImageSchema.index({
  imageType: 1,
});

ImageSchema.index({
  parentImageId: 1,
});

ImageSchema.index({
  status: 1,
});