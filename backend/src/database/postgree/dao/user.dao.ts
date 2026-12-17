
import {
  Inject,
  Injectable,
} from '@nestjs/common';

import { PgSqlConstants } from '../connection/constants.pgsql.js';

import { User } from '../models/user.model.js';

import { AbstractUserSqlDao } from '../abstract/abstract.user.js';

import { CreateUserData } from '../../../core/interfaces/create-user.interface.js';

@Injectable()
export class UserSqlDao implements AbstractUserSqlDao {

  constructor(
    @Inject(PgSqlConstants.User)
    private readonly _userModel: typeof User,
  ) {}

  async createUser(data: CreateUserData): Promise<User> {
    try {
      return await this._userModel.create({
        name: data.name,
        email: data.email,
        password: data.password,
      });
    } catch (err) {
      console.error('Create User DAO error:', err);
      throw err;
    }
  }

  async getUserByEmail(
    email: string,
  ): Promise<User | null> {
    try {
      return await this._userModel.findOne({
        where: { email },
      });
    } catch (err) {
      console.error('Get User By Email DAO error:', err);
      throw err;
    }
  }

  async getUserById(
    userId: number,
  ): Promise<User | null> {
    try {
      return await this._userModel.findOne({
        where: { id: userId },
      });
    } catch (err) {
      console.error('Get User By ID DAO error:', err);
      throw err;
    }
  }

  async checkEmailExists(
    email: string,
  ): Promise<boolean> {
    try {
      const user = await this._userModel.findOne({
        where: { email },
        attributes: ['userId'],
      });

      return user !== null;
    } catch (err) {
      console.error('Check Email Exists DAO error:', err);
      throw err;
    }
  }
}
