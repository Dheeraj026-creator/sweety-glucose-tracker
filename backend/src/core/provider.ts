import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';

import { AppConfigService } from '../config/appconfig.service.js';
import { DatabaseModule } from '../database/database.module.js';
import { AppJwtModule } from './services/jwt/jwt.module.js';
import { AuthGuard } from '../guards/auth.guard.js';

export const getProviders = (): any[] => {
  return [
    AppConfigService,

    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ];
};

export const importProviders = (): any[] => {
  return [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),

    DatabaseModule,
    AppJwtModule,
  ];
};

export const exportProviders = (): any[] => {
  return [
    AppConfigService,
    DatabaseModule,
    AppJwtModule,
  ];
};