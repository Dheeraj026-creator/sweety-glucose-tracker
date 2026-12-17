
import { Injectable } from '@nestjs/common';

import { AbstractUserSqlDao } from './postgree/abstract/abstract.user.js';

import { AbstractGlucoseReadingSqlDao } from './postgree/abstract/abstract.glucose-reading.dao.js';

@Injectable()
export class DatabaseService {

  constructor(
    public userSqlTxn: AbstractUserSqlDao,
    public glucoseReadingSqlTxn: AbstractGlucoseReadingSqlDao,
  ) {}

}
