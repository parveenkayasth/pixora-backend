import {
    IsArray,
    IsOptional,
    IsString,
  } from 'class-validator';
  
  export class UpdateJobDto {
    @IsOptional()
    @IsArray()
    outputImageIds?: string[];
  
    @IsOptional()
    @IsString()
    error?: string;
  }