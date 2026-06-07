import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { User } from './interfaces/user.interface';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  create(userData: CreateUserDto, avatar?: string) {
    const exists = this.users.find((user) => user.email === userData.email);

    if (exists) {
      throw new ConflictException('Email already exists');
    }

    const user: User = {
      id: this.nextId++,
      ...userData,
      avatar: avatar || undefined,
    };

    this.users.push(user);

    return user;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  update(id: number, userData: Partial<CreateUserDto>, avatar?: string) {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    this.users[index] = {
      ...this.users[index],
      ...userData,
      ...(avatar && { avatar }),
    };

    return this.users[index];
  }

  remove(id: number) {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    return this.users.splice(index, 1);
  }

  updateAvatar(id: number, filename: string) {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    this.users[index].avatar = filename;
    return this.users[index];
  }
}
