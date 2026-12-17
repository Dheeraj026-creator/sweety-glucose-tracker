import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { AppJwtService } from './jwt.service.js';
import { AppConfigService } from '../../../config/appconfig.service.js';

@Module({
 imports: [
  JwtModule.registerAsync({
    inject: [AppConfigService],
    useFactory: (appConfigService: AppConfigService) => {
      const jwtConfig = appConfigService.get('jwt');

      return {
        secret: jwtConfig.secret,
        signOptions: {
          expiresIn: jwtConfig.expiresIn,
        },
      };
    },
  }),
],
  providers: [AppJwtService],
  exports: [AppJwtService],
})
export class AppJwtModule {}