
import { Global, Module } from '@nestjs/common';

import {
  getProviders,
  importProviders,
  exportProviders,
} from './provider.js';

@Global()
@Module({
  imports: [
    ...importProviders(),
  ],

  providers: [
    ...getProviders(),
  ],

  exports: [
    ...exportProviders(),
  ],
})
export class CoreModule {}
