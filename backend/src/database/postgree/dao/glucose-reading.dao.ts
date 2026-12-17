
import {
  Inject,
  Injectable,
} from '@nestjs/common';

import { PgSqlConstants } from '../connection/constants.pgsql.js';

import { GlucoseReading } from '../models/glucose.model.js';

import { AbstractGlucoseReadingSqlDao } from '../abstract/abstract.glucose-reading.dao.js';

import { GlucoseSlot } from '../../../core/enums/glucose-slot.enum.js';

@Injectable()
export class GlucoseReadingSqlDao implements AbstractGlucoseReadingSqlDao {

  constructor(
    @Inject(PgSqlConstants.GlucoseReading)
    private readonly _glucoseReadingModel: typeof GlucoseReading,
  ) {}

  async createGlucoseReading(
    userId: number,
    date: Date,
    slot: GlucoseSlot,
    value: number,
  ): Promise<GlucoseReading> {
    try {
      return await this._glucoseReadingModel.create({
        userId: userId,
        date: date,
        slot: slot,
        value: value,
      });
    } catch (err) {
      console.error('Create Glucose Reading DAO error:', err);
      throw err;
    }
  }

  async getGlucoseReadingById(
    readingId: number,
    userId: number,
  ): Promise<GlucoseReading | null> {
    try {
      return await this._glucoseReadingModel.findOne({
        where: {
          glucose_id: readingId,
          userId: userId,
        },
      });
    } catch (err) {
      console.error('Get Glucose Reading By ID DAO error:', err);
      throw err;
    }
  }

  async getGlucoseReadingsByDate(
    userId: number,
    date: Date,
  ): Promise<GlucoseReading[]> {
    try {
      return await this._glucoseReadingModel.findAll({
        where: {
          userId: userId,
          date: date,
        },
        order: [['recordedAt', 'ASC']],
      });
    } catch (err) {
      console.error('Get Glucose Readings By Date DAO error:', err);
      throw err;
    }
  }

  async getGlucoseReadingsByUserId(
    userId: number,
  ): Promise<GlucoseReading[]> {
    try {
      return await this._glucoseReadingModel.findAll({
        where: {
          userId: userId,
        },
        order: [['date', 'DESC']],
      });
    } catch (err) {
      console.error('Get Glucose Readings By User ID DAO error:', err);
      throw err;
    }
  }

  async checkSlotExists(
    userId: number,
    date: Date,
    slot: GlucoseSlot,
  ): Promise<boolean> {
    try {
      const reading = await this._glucoseReadingModel.findOne({
        where: {
          userId: userId,
          date: date,
          slot: slot,
        },
        
      });

      return reading !== null;
    } catch (err) {
      console.error('Check Glucose Slot DAO error:', err);
      throw err;
    }
  }

  async updateGlucoseReading(
    readingId: number,
    userId: number,
    value: number,
  ): Promise<number> {
    try {
      const [updatedCount] = await this._glucoseReadingModel.update(
        {
          value: value,
        },
        {
          where: {
            glucose_id: readingId,
            userId: userId,
          },
        },
      );

      return updatedCount;
    } catch (err) {
      console.error('Update Glucose Reading DAO error:', err);
      throw err;
    }
  }

  async deleteGlucoseReading(
    readingId: number,
    userId: number,
  ): Promise<number> {
    try {
      const deletedCount = await this._glucoseReadingModel.destroy({
        where: {
          glucose_id: readingId,
          userId: userId,
        },
      });

      return deletedCount;
    } catch (err) {
      console.error('Delete Glucose Reading DAO error:', err);
      throw err;
    }
  }
}
