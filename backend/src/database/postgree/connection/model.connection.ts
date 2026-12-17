import { ModelCtor } from 'sequelize-typescript';

import { PgSqlConstants } from './constants.pgsql.js';

import { User } from '../models/user.model.js';
import { GlucoseReading } from '../models/glucose.model.js';

const pgsqlDBModelsProvider = [
  {
    provide: PgSqlConstants.User,
    useValue: User,
  },
  {
    provide: PgSqlConstants.GlucoseReading,
    useValue: GlucoseReading,
  },
];

const models: ModelCtor[] = pgsqlDBModelsProvider.map(
  (provider) => provider.useValue as ModelCtor,
);

export {
  models,
  pgsqlDBModelsProvider,
};