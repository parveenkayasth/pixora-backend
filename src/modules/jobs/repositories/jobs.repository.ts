import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  Job,
  JobDocument,
} from '../schemas/job.schema';

import { JobStatus } from '../enums/job-status.enum';

@Injectable()
export class JobsRepository {
  constructor(
    @InjectModel(Job.name)
    private readonly jobModel: Model<JobDocument>,
  ) {}

  async create(data: Partial<Job>): Promise<JobDocument> {
    return this.jobModel.create(data);
  }

  async findById(id: string): Promise<JobDocument | null> {
    return this.jobModel.findById(id).exec();
  }

  async update(
    id: string,
    data: Partial<Job>,
  ): Promise<JobDocument | null> {
    return this.jobModel
      .findByIdAndUpdate(id, data, {
        new: true,
      })
      .exec();
  }

  async delete(id: string): Promise<void> {
    await this.jobModel.findByIdAndDelete(id).exec();
  }

  async findAll(): Promise<JobDocument[]> {
    return this.jobModel
      .find()
      .sort({ createdAt: -1 })
      .exec();
  }

  async updateStatus(
    id: string,
    status: JobStatus,
  ): Promise<JobDocument | null> {
    return this.jobModel
      .findByIdAndUpdate(
        id,
        { status },
        { new: true },
      )
      .exec();
  }
}