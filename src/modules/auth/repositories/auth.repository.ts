import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  RefreshToken,
  RefreshTokenDocument,
} from '../schemas/refresh-token.schema';

@Injectable()
export class AuthRepository {
  constructor(
    @InjectModel(RefreshToken.name)
    private readonly refreshTokenModel: Model<RefreshTokenDocument>,
  ) {}

  async create(
    payload: Partial<RefreshToken>,
  ): Promise<RefreshTokenDocument> {
    return this.refreshTokenModel.create(payload);
  }

  async findByToken(
    token: string,
  ): Promise<RefreshTokenDocument | null> {
    return this.refreshTokenModel
      .findOne({
        token,
        revoked: false,
      })
      .exec();
  }

  async revoke(
    token: string,
  ): Promise<void> {
    await this.refreshTokenModel.updateOne(
      { token },
      {
        $set: {
          revoked: true,
        },
      },
    );
  }

  async revokeAll(
    userId: string,
  ): Promise<void> {
    await this.refreshTokenModel.updateMany(
      { userId },
      {
        $set: {
          revoked: true,
        },
      },
    );
  }
}