export class JobResponseDto {
    id: string;
  
    status: string;
  
    processingTime: number;
  
    outputImageIds: string[];
  
    createdAt: Date;
  }