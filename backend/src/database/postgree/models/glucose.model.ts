import { Sequelize } from 'sequelize';
import { DataType } from '../../../core/enums/data-type.enum.js';
import { GlucoseSlot } from '../../../core/enums/glucose-slot.enum.js';

import {
  BelongsTo,
  Column,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';

import { User, UserColumns } from './user.model.js';

const enum GlucoseReadingColumns {
  Id = 'glucose_id',
  UserId = 'userId',
  Date = 'date',
  Slot = 'slot',
  Value = 'value',
  RecordedAt = 'recordedAt',
}

const enum GlucoseReadingAlias {
  User = 'User',
}

@Table({
  tableName: 'glucose_readings',
  timestamps: false,
})
class GlucoseReading extends Model {
  @PrimaryKey
  @Column({
    type: DataType.INT,
    allowNull: false,
    autoIncrement: true,
  })
  declare [GlucoseReadingColumns.Id]: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INT,
    allowNull: false,
  })
  declare [GlucoseReadingColumns.UserId]: number;

  @BelongsTo(() => User, {
    foreignKey: GlucoseReadingColumns.UserId,
    targetKey: UserColumns.Id,
    as: GlucoseReadingAlias.User,
  })
  declare User: User;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare [GlucoseReadingColumns.Date]: Date;

  @Column({
    type: `${DataType.VARCHAR}(30)`,
    allowNull: false,
  })
  declare [GlucoseReadingColumns.Slot]: GlucoseSlot;

  @Column({
    type: DataType.INT,
    allowNull: false,
  })
  declare [GlucoseReadingColumns.Value]: number;

  @Default(Sequelize.literal('CURRENT_TIMESTAMP'))
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare [GlucoseReadingColumns.RecordedAt]: Date;
}

export {
  GlucoseReadingColumns,
  GlucoseReadingAlias,
  GlucoseReading,
};
