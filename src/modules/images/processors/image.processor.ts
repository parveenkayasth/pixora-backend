import sharp, { Sharp } from 'sharp';

export abstract class ImageProcessor {
  protected image: Sharp;

  constructor(buffer: Buffer) {
    this.image = sharp(buffer);
  }

  protected async toBuffer(): Promise<Buffer> {
    return this.image.toBuffer();
  }
}