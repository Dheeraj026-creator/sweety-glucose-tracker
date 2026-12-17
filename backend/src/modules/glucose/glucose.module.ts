
import { Module } from '@nestjs/common';

import { GlucoseController } from './glucose.controller.js';
import { GlucoseService } from './glucise.service.js';
import { AbstractGlucoseService } from './abstract/glucose.service.abstract.js';

@Module({
  controllers: [GlucoseController],
  providers: [
    {
      provide: AbstractGlucoseService,
      useClass: GlucoseService,
    },
  ],
})
export class GlucoseModule {}
