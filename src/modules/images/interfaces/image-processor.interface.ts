export interface IImageProcessor {
  readonly type: string;

  process(
    buffer: Buffer,
    options: Record<string, unknown>,
  ): Promise<Buffer>;
}