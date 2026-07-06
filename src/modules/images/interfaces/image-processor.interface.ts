export interface IImageProcessor {
    readonly type: string;
  
    process(
      buffer: Buffer,
      options: Record<string, any>,
    ): Promise<Buffer>;
  }