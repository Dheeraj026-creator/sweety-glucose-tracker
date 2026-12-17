
import { Module } from '@nestjs/common';

import { UserController } from './users.controller.js';

import { UserService } from './users.service.js';

import { AbstractUsersService } from './abstract/users.service.abstract.js';

@Module({
  controllers: [
    UserController,
  ],

  providers: [
    {
      provide: AbstractUsersService,
      useClass: UserService,
    },
  ],
})
export class UserModule {}
