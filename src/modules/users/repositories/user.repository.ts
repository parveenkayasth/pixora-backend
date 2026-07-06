import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model, UpdateQuery } from 'mongoose';

import { User, UserDocument } from '../schemas/user.schema';

@Injectable()
export class UserRepository {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(
    payload: Partial<User>,
  ): Promise<UserDocument> {
    return this.userModel.create(payload);
  }

  async findById(
    id: string,
  ): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  async findByEmail(
    email: string,
  ): Promise<UserDocument | null> {
    return this.userModel
      .findOne({
        email: email.toLowerCase(),
      })
      .select('+password')
      .exec();
  }

  async existsByEmail(
    email: string,
  ): Promise<boolean> {
    const count = await this.userModel.countDocuments({
      email: email.toLowerCase(),
    });

    return count > 0;
  }

  async updateById(
    id: string,
    payload: UpdateQuery<User>,
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(
      id,
      payload,
      {
        new: true,
      },
    );
  }

  async updateLastLogin(
    id: string,
  ): Promise<void> {
    await this.userModel.updateOne(
      { _id: id },
      {
        $set: {
          lastLogin: new Date(),
        },
      },
    );
  }

  async deleteById(
    id: string,
  ): Promise<void> {
    await this.userModel.deleteOne({
      _id: id,
    });
  }

  async findOne(
    filter: Partial<User>,
  ): Promise<UserDocument | null> {
    return this.userModel.findOne(filter).exec();
  }
}