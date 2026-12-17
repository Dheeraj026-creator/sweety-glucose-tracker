import { Injectable } from '@nestjs/common';

@Injectable()
export class AppConfigService {

  private readonly envConfig: { [key: string]: any } = {};

  constructor() {

    /* PostgreSQL Database configuration */
    this.envConfig.postgres = {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };

    /* JWT configuration */
    this.envConfig.jwt = {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    };

  }

  get(key: string): any {
    return this.envConfig[key];
  }

}