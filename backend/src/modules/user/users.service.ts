import { Injectable, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { DatabaseService } from '../../database/database.service.js';
import { AppJwtService } from '../../core/services/jwt/jwt.service.js';

import {
  AppResponse,
  createResponse,
} from '../../shared/app.response.js';

import { ResponseMessages } from '../../shared/message.response.js';

import { CreateUserDto } from './dto/create-user.dto.js';
import { LoginUserDto } from './dto/create-user.dto.js';

import { AbstractUsersService } from './abstract/users.service.abstract.js';

@Injectable()
export class UserService implements AbstractUsersService {

  constructor(
    private readonly _databaseService: DatabaseService,
    private readonly _jwtService: AppJwtService,
  ) {}

  async createUser(data: CreateUserDto): Promise<AppResponse> {
    try {

      // Check whether email already exists
      const emailExists =
        await this._databaseService.userSqlTxn.checkEmailExists(data.email);

      if (emailExists) {
        return createResponse(
          HttpStatus.BAD_REQUEST,
          ResponseMessages.GMAIL_ALREADY_EXISTS,
        );
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(data.password, 10);

      // Save user in database
      const user = await this._databaseService.userSqlTxn.createUser({
        name: data.name,
        email: data.email,
        password: hashedPassword,
      });

      // Return success response
      return createResponse(
        HttpStatus.CREATED,
        ResponseMessages.USER_CREATED,
      );

    } catch (err) {
      console.error('Create User Service error:', err);

      return createResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        ResponseMessages.USER_CREATE_FAILED,
      );
    }
  }

  async loginUser(data: LoginUserDto): Promise<AppResponse> {
    try {

      // Find user using email
      const user = await this._databaseService.userSqlTxn.getUserByEmail(
        data.email,
      );

      // Check whether user exists
      if (!user) {
        return createResponse(
          HttpStatus.UNAUTHORIZED,
          ResponseMessages.INVALID_CREDENTIALS,
        );
      }

      // Compare entered password with stored hashed password
      const passwordMatches = await bcrypt.compare(
        data.password,
        user.password,
      );

      if (!passwordMatches) {
        return createResponse(
          HttpStatus.UNAUTHORIZED,
          ResponseMessages.INVALID_PW,
        );
      }

      // Generate JWT token
      const accessToken = await this._jwtService.generateToken({
        userId: user.userId,
        email: user.email,
      });

      // Return token and user details
      return createResponse(
        HttpStatus.OK,
        ResponseMessages.LOGIN_SUCCESS,
        {
          accessToken: accessToken,
          user: {
            userId: user.userId,
            name: user.name,
            email: user.email,
          },
        },
      );

    } catch (err) {
      console.error('Login User Service error:', err);

      return createResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        ResponseMessages.LOGIN_FAILED,
      );
    }
  }
}