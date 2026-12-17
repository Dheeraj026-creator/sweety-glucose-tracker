import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AppJwtService {
  constructor(
    private readonly _jwtService: JwtService,
  ) {}

  async generateToken(payload: object): Promise<string> {
    return await this._jwtService.signAsync(payload);
  }

  async verifyToken(token: string): Promise<any> {
    return await this._jwtService.verifyAsync(token);
  }
}