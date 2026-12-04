import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UserEntity, UserRole } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
  ) {}

  findByEmail(email: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { email },
    });
  }

  findById(id: number): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { id },
    });
  }

  async createUser(
    userData: Pick<UserEntity, 'email' | 'username' | 'password'> & {
      role?: UserRole;
    },
  ): Promise<UserEntity> {
    const user = this.usersRepository.create({
      ...userData,
      role: userData.role ?? UserRole.TECH,
    });

    return this.usersRepository.save(user);
  }
}