import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

import { AUTHORIZE_KEY } from '../core/decorator/authorize.decorator.js';

import { AppJwtService } from '../core/services/jwt/jwt.service.js';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(
    private readonly _jwtService: AppJwtService,
    private readonly _reflector: Reflector,
  ) {}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {

    const isAuthorized =
      this._reflector.getAllAndOverride<boolean>(
        AUTHORIZE_KEY,
        [
          context.getHandler(),
          context.getClass(),
        ],
      );

    if (!isAuthorized) {
      return true;
    }

    const request = context.switchToHttp().getRequest();

    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException(
        'Access token is required.',
      );
    }

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException(
        'Invalid authorization header.',
      );
    }

    try {

      const payload = await this._jwtService.verifyToken(token);

      request.user = payload;

      return true;

    } catch (error) {

      console.error('AuthGuard token validation error:', error);

      throw new UnauthorizedException(
        'Invalid or expired access token.',
      );
    }
  }
}