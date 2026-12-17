
import { GlucoseReading } from "../models/glucose.model.js";

import { GlucoseSlot } from '../../../core/enums/glucose-slot.enum.js';

export abstract class AbstractGlucoseReadingSqlDao {

  abstract createGlucoseReading(
    userId: number,
    date: Date,
    slot: GlucoseSlot,
    value: number,
  ): Promise<GlucoseReading>;

  abstract getGlucoseReadingById(
    readingId: number,
    userId: number,
  ): Promise<GlucoseReading | null>;

  abstract getGlucoseReadingsByDate(
    userId: number,
    date: Date,
  ): Promise<GlucoseReading[]>;

  abstract getGlucoseReadingsByUserId(
    userId: number,
  ): Promise<GlucoseReading[]>;

  abstract checkSlotExists(
    userId: number,
    date: Date,
    slot: GlucoseSlot,
  ): Promise<boolean>;

  abstract updateGlucoseReading(
    readingId: number,
    userId: number,
    value: number,
  ): Promise<number>;

  abstract deleteGlucoseReading(
    readingId: number,
    userId: number,
  ): Promise<number>;

}
