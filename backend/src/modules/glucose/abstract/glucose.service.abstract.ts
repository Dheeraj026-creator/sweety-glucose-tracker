
import { AppResponse } from '../../../shared/app.response.js';
import {
  CreateGlucoseDto,
  UpdateGlucoseDto,
} from '../dto/glucose.dto.js';

export abstract class AbstractGlucoseService {
  abstract createReading(
    userId: number,
    data: CreateGlucoseDto,
  ): Promise<AppResponse>;

  abstract getReadingsByDate(
    userId: number,
    date: Date,
  ): Promise<AppResponse>;

  abstract getAllReadings(
    userId: number,
  ): Promise<AppResponse>;

  abstract updateReading(
    userId: number,
    readingId: number,
    data: UpdateGlucoseDto,
  ): Promise<AppResponse>;

  abstract deleteReading(
    userId: number,
    readingId: number,
  ): Promise<AppResponse>;

  abstract getReports(
    userId: number,
    selectedDate: string,
  ): Promise<AppResponse>;
}
