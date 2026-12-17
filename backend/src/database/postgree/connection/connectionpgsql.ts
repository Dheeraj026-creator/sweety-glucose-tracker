
import { AppConfigService } from '../../../config/appconfig.service.js';

import { Sequelize } from 'sequelize-typescript';

import { PgSqlConstants } from './constants.pgsql.js';

import { models } from './model.connection.js';

export const pgsqlProvider = [
  {
    provide: PgSqlConstants.PGSQL_PROVIDER,

    useFactory: async (
      _appConfigSvc: AppConfigService,
    ) => {
      let sequelize: Sequelize | null = null;

      try {
        const dbConfig = _appConfigSvc.get('postgres');

        sequelize = new Sequelize({
          dialect: 'postgres',

          host: dbConfig.host,
          port: dbConfig.port,
          username: dbConfig.username,
          password: dbConfig.password,
          database: dbConfig.database,

          models: models,

          logging: console.log,
        });

        await sequelize.authenticate();

        await sequelize.sync();

        console.log('PostgreSQL connected successfully');

        return sequelize;

      } catch (err) {
        console.error('PostgreSQL connection failed:', err);
        throw err;
      }
    },

    inject: [AppConfigService],
  },
];
