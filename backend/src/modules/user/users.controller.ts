import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';

import { CreateUserDto } from './dto/create-user.dto.js';
import { LoginUserDto } from './dto/create-user.dto.js';

import { AbstractUsersService } from './abstract/users.service.abstract.js';

@Controller('users')
export class UserController {

  constructor(
    private readonly _userService: AbstractUsersService,
  ) {}

  @Post('register')
  async createUser(@Body() data: CreateUserDto) {
    return await this._userService.createUser(data);
  }

  @Post('login')
  async loginUser(@Body() data: LoginUserDto) {
    return await this._userService.loginUser(data);
  }
}