import {
    Injectable,
    NotFoundException,
  } from '@nestjs/common';
  import { Types } from 'mongoose';
  
  import { JobsRepository } from '../repositories/jobs.repository';
  import { CreateJobDto } from '../dto/create-job.dto';
  import { JobStatus } from '../enums/job-status.enum';
  import { Job } from '../schemas/job.schema';
  import { JobDocument } from '../schemas/job.schema';
  
  @Injectable()
  export class JobsService {
    constructor(
      private readonly jobsRepository: JobsRepository,
    ) {}
  
    async create(dto: CreateJobDto): Promise<JobDocument> {
      return this.jobsRepository.create({
        originalImageId: new Types.ObjectId(dto.originalImageId),
        userId: dto.userId
          ? new Types.ObjectId(dto.userId)
          : undefined,
        operations: dto.operations,
        status: JobStatus.PENDING,
      });
    }
  
    async findAll(): Promise<JobDocument[]> {
      return this.jobsRepository.findAll();
    }
  
    async findById(id: string): Promise<JobDocument> {
      const job = await this.jobsRepository.findById(id);
  
      if (!job) {
        throw new NotFoundException('Job not found');
      }
  
      return job;
    }
  
    async start(id: string): Promise<JobDocument> {
      return this.update(id, {
        status: JobStatus.PROCESSING,
        startedAt: new Date(),
      });
    }
  
    async complete(
      id: string,
      outputImageIds: string[],
    ): Promise<JobDocument> {
      return this.update(id, {
        status: JobStatus.COMPLETED,
        completedAt: new Date(),
        outputImageIds: outputImageIds.map(
          (id) => new Types.ObjectId(id),
        ),
      });
    }
  
    async fail(
      id: string,
      error: string,
    ): Promise<JobDocument> {
      return this.update(id, {
        status: JobStatus.FAILED,
        error,
      });
    }
  
    async cancel(id: string): Promise<JobDocument> {
      return this.update(id, {
        status: JobStatus.CANCELLED,
      });
    }
  
    async delete(id: string): Promise<void> {
      await this.findById(id);
      await this.jobsRepository.delete(id);
    }
  
    private async update(
      id: string,
      data: Partial<Job>,
    ): Promise<JobDocument> {
      const job = await this.jobsRepository.update(id, data);
  
      if (!job) {
        throw new NotFoundException('Job not found');
      }
  
      return job;
    }
  }