import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
  } from '@nestjs/common';
  
  import { JobsService } from '../services/jobs.service';
  import { CreateJobDto } from '../dto/create-job.dto';
  import { UpdateJobDto } from '../dto/update-job.dto';
  
  @Controller({
    path: 'jobs',
    version: '1',
  })
  export class JobsController {
    constructor(
      private readonly jobsService: JobsService,
    ) {}
  
    @Post()
    create(@Body() dto: CreateJobDto) {
      return this.jobsService.create(dto);
    }
  
    @Get()
    findAll() {
      return this.jobsService.findAll();
    }
  
    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.jobsService.findById(id);
    }
  
    @Patch(':id/start')
    start(@Param('id') id: string) {
      return this.jobsService.start(id);
    }
  
    @Patch(':id/complete')
    complete(
      @Param('id') id: string,
      @Body() dto: UpdateJobDto,
    ) {
      return this.jobsService.complete(
        id,
        dto.outputImageIds ?? [],
      );
    }
  
    @Patch(':id/fail')
    fail(
      @Param('id') id: string,
      @Body() dto: UpdateJobDto,
    ) {
      return this.jobsService.fail(
        id,
        dto.error ?? 'Unknown error',
      );
    }
  
    @Patch(':id/cancel')
    cancel(@Param('id') id: string) {
      return this.jobsService.cancel(id);
    }
  
    @Delete(':id')
    delete(@Param('id') id: string) {
      return this.jobsService.delete(id);
    }
  }