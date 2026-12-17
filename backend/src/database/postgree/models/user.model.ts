import { Sequelize } from 'sequelize';
import { DataType } from '../../../core/enums/data-type.enum.js';
import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
} from 'sequelize-typescript';

const enum UserColumns {
  Id = 'userId',
  Name = 'name',
  Email = 'email',
  Password = 'password',
  RegisteredAt = 'registeredAt',
}

@Table({
  tableName: 'users',
  timestamps: false,
})
class User extends Model {
  @PrimaryKey
  @Column({
    type: DataType.INT,
    allowNull: false,
    autoIncrement: true,
  })
  declare [UserColumns.Id]: number;

  @Column({
    type: `${DataType.VARCHAR}(100)`,
    allowNull: false,
  })
  declare [UserColumns.Name]: string;

  @Column({
    type: `${DataType.VARCHAR}(150)`,
    allowNull: false,
    unique: true,
  })
  declare [UserColumns.Email]: string;

  @Column({
    type: `${DataType.VARCHAR}(255)`,
    allowNull: false,
  })
  declare [UserColumns.Password]: string;

  @Default(Sequelize.literal('CURRENT_TIMESTAMP'))
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare [UserColumns.RegisteredAt]: Date;
}

export {
  UserColumns,
  User,
};
