import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from './user.logger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

/** Define the interface for User (id, name, email) */
export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UserService {
  constructor(private readonly loggerService: LoggerService) { }
  private users: User[] = [];

  findAllUsers(name: string = '') {
    this.loggerService.log(
      'UserService : findAllUsers :: START - finding all users',
    );
    const result = this.users.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase()),
    );
    this.loggerService.log(
      'UserService : findAllUsers :: END - Found all users : ',
      result,
    );
    return result;
  }

  findUserById(id: number) {
    this.loggerService.log(
      `UserService : findUserById :: START - find the user with the id : ${id}`,
    );

    const user = this.users.find((user) => user.id === id);

    if (!user) {
      this.loggerService.log(
        `UserService : findUserById :: END - user with the id : ${id} not found`,
      );
      throw new NotFoundException(`User with the id : ${id} not found`);
    }

    this.loggerService.log(
      `UserService : findUserById :: END - found the user with the id : ${id}`,
      user,
    );

    return user;
  }

  createUser(dto: CreateUserDto) {
    this.loggerService.log(
      `UserService : createUser :: START - creating a new user with the data : `,
      dto,
    );
    const newUser: User = {
      id: this.users.length + 1,
      name: dto.name,
      email: dto.email,
    };
    this.users.push(newUser);
    this.loggerService.log(
      `UserService : createUser :: END - created a new user with the data : `,
      newUser,
    );
    return newUser;
  }

  updateUser(id: number, dto: UpdateUserDto) {
    this.loggerService.log(
      `UserService : updateUser :: START - updating the user with the id : ${id} and data : `,
      dto,
    );
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) {
      this.loggerService.log(
        `UserService : updateUser :: END - user with the id : ${id} not found`,
      );
      return null;
    }
    const updatedUser: User = { ...this.users[index], ...dto };
    this.users[index] = updatedUser;
    this.loggerService.log(
      `UserService : updateUser :: END - updated the user with the id : ${id} and data : `,
      updatedUser,
    );
    return updatedUser;
  }

  deleteUser(id: number) {
    this.loggerService.log(
      `UserService : deleteUser :: START - deleting the user with the id : ${id}`,
    );
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) {
      this.loggerService.log(
        `UserService : deleteUser :: END - user with the id : ${id} not found`,
      );
      return null;
    }
    const deletedUser = this.users.splice(index, 1)[0];
    this.loggerService.log(
      `UserService : deleteUser :: END - deleted the user with the id : ${id} and data : `,
      deletedUser,
    );
    return deletedUser;
  }
}
