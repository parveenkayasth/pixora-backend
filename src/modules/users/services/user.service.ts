import {
    ConflictException,
    Injectable,
    NotFoundException,
  } from '@nestjs/common';
  
  import { UserRepository } from '../repositories/user.repository';
  import { UserDocument } from '../schemas/user.schema';
  
  @Injectable()
  export class UserService {
    constructor(
      private readonly userRepository: UserRepository,
    ) {}
  
    async getById(
      id: string,
    ): Promise<UserDocument> {
      const user =
        await this.userRepository.findById(id);
  
      if (!user) {
        throw new NotFoundException(
          'User not found',
        );
      }
  
      return user;
    }
  
    async getByEmail(
      email: string,
    ): Promise<UserDocument | null> {
      return this.userRepository.findByEmail(email);
    }
  
    async emailExists(
      email: string,
    ): Promise<boolean> {
      return this.userRepository.existsByEmail(
        email,
      );
    }
  
    async create(
      payload: Partial<UserDocument>,
    ): Promise<UserDocument> {
      const exists =
        await this.userRepository.existsByEmail(
          payload.email!,
        );
  
      if (exists) {
        throw new ConflictException(
          'Email already exists',
        );
      }
  
      return this.userRepository.create(payload);
    }
  
    async updateLastLogin(
      id: string,
    ): Promise<void> {
      await this.userRepository.updateLastLogin(
        id,
      );
    }
  }