import { Module } from '@nestjs/common';
import { CoreModule } from './core/core.module.js';
import { UserModule } from './modules/user/users.module.js';
import { GlucoseModule } from './modules/glucose/glucose.module.js';


@Module({
  imports: [CoreModule,UserModule,GlucoseModule],

})
export class AppModule {}
