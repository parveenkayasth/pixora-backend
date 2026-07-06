export class HealthResponseDto {
    success: boolean;
  
    status: string;
  
    timestamp: string;
  
    uptime: number;
  
    application: {
      name: string;
      version: string;
      environment: string;
    };
  
    database: {
      status: string;
    };
  }