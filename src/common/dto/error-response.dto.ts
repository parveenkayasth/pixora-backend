export class ErrorResponseDto {
    success: boolean;
  
    statusCode: number;
  
    message: string | string[];
  
    errors?: unknown;
  
    path?: string;
  
    method?: string;
  
    timestamp: string;
  }