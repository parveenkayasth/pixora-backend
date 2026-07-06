import {
    IsArray,
    IsMongoId,
    IsOptional,
    IsString,
    ValidateNested,
  } from 'class-validator';
  import { Type } from 'class-transformer';
  
  export class ImageOperationDto {
    @IsString()
    type: string;
  
    @IsOptional()
    width?: number;
  
    @IsOptional()
    height?: number;
  
    @IsOptional()
    quality?: number;
  
    @IsOptional()
    format?: string;
  
    @IsOptional()
    left?: number;
  
    @IsOptional()
    top?: number;
  
    @IsOptional()
    angle?: number;
  
    @IsOptional()
    watermark?: string;
  }
  
  export class ProcessImageDto {
    @IsMongoId()
    imageId: string;
  
    @IsOptional()
    @IsString()
    outputFormat?: string;
  
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ImageOperationDto)
    operations: ImageOperationDto[];
  }