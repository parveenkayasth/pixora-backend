import {
    IsInt,
    IsMongoId,
    Max,
    Min,
  } from 'class-validator';
  
  export class ResizeImageDto {
    @IsMongoId()
    imageId: string;
  
    @IsInt()
    @Min(1)
    @Max(10000)
    width: number;
  
    @IsInt()
    @Min(1)
    @Max(10000)
    height: number;
  }