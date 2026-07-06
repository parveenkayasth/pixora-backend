import {
  IsArray,
  IsMongoId,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

export class ImageOperationDto {
  type: string;

  options: Record<string, unknown>;
}

export class ProcessImageDto {
  @IsMongoId()
  imageId: string;

  @IsMongoId()
  jobId: string;

  @IsArray()
  @ValidateNested({
    each: true,
  })
  @Type(() => ImageOperationDto)
  operations: ImageOperationDto[];
}