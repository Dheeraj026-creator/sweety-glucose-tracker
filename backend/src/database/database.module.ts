
import { Module } from '@nestjs/common';

import { pgsqlProvider } from './postgree/connection/connectionpgsql.js';

import { pgsqlDBModelsProvider } from './postgree/connection/model.connection.js';

import { AbstractUserSqlDao } from './postgree/abstract/abstract.user.js';

import { UserSqlDao } from './postgree/dao/user.dao.js';

import { AbstractGlucoseReadingSqlDao } from './postgree/abstract/abstract.glucose-reading.dao.js';

import { GlucoseReadingSqlDao } from './postgree/dao/glucose-reading.dao.js';

import { DatabaseService } from './database.service.js';

@Module({
  providers: [
    ...pgsqlProvider,
    ...pgsqlDBModelsProvider,

    DatabaseService,

    {
      provide: AbstractUserSqlDao,
      useClass: UserSqlDao,
    },

    {
      provide: AbstractGlucoseReadingSqlDao,
      useClass: GlucoseReadingSqlDao,
    },
  ],

  exports: [
    DatabaseService,
  ],
})
export class DatabaseModule {}
