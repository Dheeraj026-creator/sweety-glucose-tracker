
import { Injectable, HttpStatus } from '@nestjs/common';

import { DatabaseService } from '../../database/database.service.js';

import {
  AppResponse,
  createResponse,
} from '../../shared/app.response.js';

import { ResponseMessages } from '../../shared/message.response.js';

import {
  CreateGlucoseDto,
  UpdateGlucoseDto,
} from './dto/glucose.dto.js';

import { AbstractGlucoseService } from './abstract/glucose.service.abstract.js';

@Injectable()
export class GlucoseService implements AbstractGlucoseService {
  constructor(
    private readonly _databaseService: DatabaseService,
  ) {}

  async createReading(
    userId: number,
    data: CreateGlucoseDto,
  ): Promise<AppResponse> {
    try {
    const today = new Date();
today.setHours(0, 0, 0, 0);

const selectedDate = new Date(data.date);
selectedDate.setHours(0, 0, 0, 0);

if (selectedDate.getTime() !== today.getTime()) {
  return createResponse(
    HttpStatus.BAD_REQUEST,
    'You can only add glucose readings for the current date.',
  );
}
const dailyReadings =
        await this._databaseService.glucoseReadingSqlTxn.getGlucoseReadingsByDate(
          userId,
          data.date,
        );

      if (dailyReadings.length >= 4) {
        return createResponse(
          HttpStatus.BAD_REQUEST,
          'You can add only 4 readings per day.',
        );
      }
      const existingReading =
        await this._databaseService.glucoseReadingSqlTxn.checkSlotExists(
          userId,
          data.date,
          data.slot,
        );

      if (existingReading) {
        return createResponse(
          HttpStatus.BAD_REQUEST,
          `You already have a ${this.getSlotName(data.slot)} reading for this date.`,
        );
      }

      

      const reading =
        await this._databaseService.glucoseReadingSqlTxn.createGlucoseReading(
          userId,
          data.date,
          data.slot,
          data.value,
        );

      return createResponse(
        HttpStatus.CREATED,
        'Glucose reading added successfully.',
        reading,
      );
    } catch (err) {
      console.error('Create Glucose Reading error:', err);

      return createResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Failed to add glucose reading.',
      );
    }
  }

 
async getReadingsByDate(
  userId: number,
  date: Date,
): Promise<AppResponse> {
  try {
    const readings =
      await this._databaseService.glucoseReadingSqlTxn.getGlucoseReadingsByDate(
        userId,
        date,
      );

    const values = readings.map((reading) => reading.value);

    const count = values.length;

    const highest = count ? Math.max(...values) : null;
    const lowest = count ? Math.min(...values) : null;

    const average = count
      ? Number(
          (
            values.reduce((total, value) => total + value, 0) / count
          ).toFixed(1),
        )
      : null;

    return createResponse(
      HttpStatus.OK,
      count
        ? 'Glucose readings fetched successfully.'
        : 'No glucose readings found for this date.',
      {
        readings,
        summary: {
          highest,
          lowest,
          average,
          count,
        },
      },
    );
  } catch (err) {
    console.error('Get Glucose Readings By Date error:', err);

    return createResponse(
      HttpStatus.INTERNAL_SERVER_ERROR,
      'Failed to fetch glucose readings.',
    );
  }
}


  
async getAllReadings(userId: number): Promise<AppResponse> {
  try {
    const readings =
      await this._databaseService.glucoseReadingSqlTxn.getGlucoseReadingsByUserId(
        userId,
      );

    const values = readings.map((reading) => reading.value);

    const count = values.length;


    

    return createResponse(
      HttpStatus.OK,
      count
        ? 'Glucose readings fetched successfully.'
        : 'You have not added any glucose readings yet.',
      {
        readings,
        
      },
    );
  } catch (err) {
    console.error('Get All Glucose Readings error:', err);

    return createResponse(
      HttpStatus.INTERNAL_SERVER_ERROR,
      'Failed to fetch glucose readings.',
    );
  }
}


  async updateReading(
    userId: number,
    readingId: number,
    data: UpdateGlucoseDto,
  ): Promise<AppResponse> {
    try {
      const reading =
        await this._databaseService.glucoseReadingSqlTxn.getGlucoseReadingById(
          readingId,
          userId,
        );

      if (!reading) {
        return createResponse(
          HttpStatus.NOT_FOUND,
          'Glucose reading not found.',
        );
      }

      const updatedReading =
        await this._databaseService.glucoseReadingSqlTxn.updateGlucoseReading(
          readingId,
          userId,
          data.value,
        );

      return createResponse(
        HttpStatus.OK,
        'Glucose reading updated successfully.',
        updatedReading,
      );
    } catch (err) {
      console.error('Update Glucose Reading error:', err);

      return createResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Failed to update glucose reading.',
      );
    }
  }

  async deleteReading(
    userId: number,
    readingId: number,
  ): Promise<AppResponse> {
    try {
      const reading =
        await this._databaseService.glucoseReadingSqlTxn.getGlucoseReadingById(
          readingId,
          userId,
        );

      if (!reading) {
        return createResponse(
          HttpStatus.NOT_FOUND,
          'Glucose reading not found.',
        );
      }

      await this._databaseService.glucoseReadingSqlTxn.deleteGlucoseReading(
        readingId,
        userId,
      );

      return createResponse(
        HttpStatus.OK,
        'Glucose reading deleted successfully.',
      );
    } catch (err) {
      console.error('Delete Glucose Reading error:', err);

      return createResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Failed to delete glucose reading.',
      );
    }
  }

  async getReports(
    userId: number,
    selectedDate: string,
  ): Promise<AppResponse> {
    try {
      const selected = new Date(`${selectedDate}T00:00:00`);

      if (Number.isNaN(selected.getTime())) {
        return createResponse(
          HttpStatus.BAD_REQUEST,
          'Please provide a valid report date.',
        );
      }

      const year = selected.getFullYear();
      const month = selected.getMonth();

      const monthStart = new Date(year, month, 1);
      const previousMonthStart = new Date(year, month - 1, 1);
      const previousMonthEnd = new Date(year, month, 0);

      const allReadings =
        await this._databaseService.glucoseReadingSqlTxn.getGlucoseReadingsByUserId(
          userId,
        );

      const toDateString = (date: Date): string =>
        date.toISOString().split('T')[0];

      const getReadingDate = (reading: any): string => {
        if (typeof reading.date === 'string') {
          return reading.date.substring(0, 10);
        }

        return toDateString(new Date(reading.date));
      };

      const calculateStats = (readings: any[]) => {
        if (!readings.length) {
          return {
            highest: null,
            lowest: null,
            average: null,
            count: 0,
            message: 'No glucose readings found for this period.',
          };
        }

        const values = readings.map(
          (reading) => Number(reading.value),
        );

        const highest = Math.max(...values);
        const lowest = Math.min(...values);
        const average =
          values.reduce((total, value) => total + value, 0) /
          values.length;

        return {
          highest,
          lowest,
          average: Number(average.toFixed(1)),
          count: readings.length,
        };
      };

      const dailyReadings = allReadings.filter(
        (reading) => getReadingDate(reading) === selectedDate,
      );

      const monthToDateReadings = allReadings.filter((reading) => {
        const date = getReadingDate(reading);

        return (
          date >= toDateString(monthStart) &&
          date <= selectedDate
        );
      });

      const previousMonthReadings = allReadings.filter((reading) => {
        const date = getReadingDate(reading);

        return (
          date >= toDateString(previousMonthStart) &&
          date <= toDateString(previousMonthEnd)
        );
      });

      return createResponse(
        HttpStatus.OK,
        'Glucose reports fetched successfully.',
        {
          daily: {
            date: selectedDate,
            ...calculateStats(dailyReadings),
            readings: dailyReadings,
          },
          monthToDate: {
            startDate: toDateString(monthStart),
            endDate: selectedDate,
            ...calculateStats(monthToDateReadings),
          },
          monthly: {
            startDate: toDateString(previousMonthStart),
            endDate: toDateString(previousMonthEnd),
            ...calculateStats(previousMonthReadings),
          },
        },
      );
    } catch (err) {
      console.error('Get Glucose Reports error:', err);

      return createResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Failed to generate glucose reports.',
      );
    }
  }

  private getSlotName(slot: string): string {
    const slotNames: Record<string, string> = {
      MORNING: 'Morning',
      AFTER_BREAKFAST: 'After breakfast',
      AFTER_LUNCH: 'After lunch',
      AFTER_DINNER: 'After dinner',
    };

    return slotNames[slot] || slot;
  }
}
