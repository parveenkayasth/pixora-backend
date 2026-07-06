export interface UploadFileOptions {
    folder: string;
    filename: string;
    mimeType: string;
    buffer: Buffer;
  }
  
  export interface UploadedFile {
    key: string;
    filename: string;
    url: string;
    size: number;
    mimeType: string;
  }
  
  export interface StorageProvider {
    upload(
      options: UploadFileOptions,
    ): Promise<UploadedFile>;
  
    delete(
      key: string,
    ): Promise<void>;
  
    exists(
      key: string,
    ): Promise<boolean>;
  
    getUrl(
      key: string,
    ): Promise<string>;
  
    copy(
      source: string,
      destination: string,
    ): Promise<void>;
  
    move(
      source: string,
      destination: string,
    ): Promise<void>;
  }