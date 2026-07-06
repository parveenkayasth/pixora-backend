import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { JobStatus } from '../enums/job-status.enum';
import { JobType } from '../enums/job-type.enum';

import { User } from '../../users/schemas/user.schema';
import { Image } from '../../images/schemas/image.schema';

export type JobDocument = HydratedDocument<Job>;

@Schema({
  collection: 'jobs',
  timestamps: true,
  versionKey: false,
})
export class Job {

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
    index: true,
  })
  userId: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: Image.name,
    required: true,
    index: true,
  })
  originalImageId: Types.ObjectId;

  @Prop({
    type: [{ type: Types.ObjectId, ref: Image.name }],
    default: [],
  })
  outputImageIds: Types.ObjectId[];

  @Prop({
    enum: JobStatus,
    default: JobStatus.PENDING,
    index: true,
  })
  status: JobStatus;

  @Prop({
    enum: JobType,
    default: JobType.SINGLE,
  })
  jobType: JobType;

  @Prop({
    type: Array,
    default: [],
  })
  operations: any[];

  @Prop()
  startedAt?: Date;

  @Prop()
  completedAt?: Date;

  @Prop({
    default: 0,
  })
  processingTime: number;

  @Prop({
    default: 0,
  })
  retryCount: number;

  @Prop()
  error?: string;

  @Prop({
    type: {
      worker: String,
      queue: String,
      processor: String,
      nodeVersion: String,
      ipAddress: String,
      userAgent: String,
    },
    default: {},
  })
  metadata: {
    worker?: string;
    queue?: string;
    processor?: string;
    nodeVersion?: string;
    ipAddress?: string;
    userAgent?: string;
  };
}

export const JobSchema = SchemaFactory.createForClass(Job);

JobSchema.index({ status: 1 });
JobSchema.index({ userId: 1, createdAt: -1 });
JobSchema.index({ originalImageId: 1 });