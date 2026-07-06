import {
    IsArray,
    IsMongoId,
    IsOptional,
    IsString,
    ValidateNested,
  } from 'class-validator';
  import { Type } from 'class-transformer';
  
  export class JobOperationDto {
    @IsString()
    type: string;
  
    @IsOptional()
    options?: Record<string, unknown>;
  }
  
  export class CreateJobDto {
    @IsMongoId()
    originalImageId: string;
  
    @IsOptional()
    @IsMongoId()
    userId?: string;
  
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => JobOperationDto)
    operations: JobOperationDto[];
  }