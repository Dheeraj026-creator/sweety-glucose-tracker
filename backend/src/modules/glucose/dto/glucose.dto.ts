import {
  IsDate,
  IsEnum,
  IsInt,
  IsNotEmpty,
  Max,
  Min,
} from 'class-validator';

import { Type } from 'class-transformer';
import { GlucoseSlot } from '../../../core/enums/glucose-slot.enum.js';

export class CreateGlucoseDto {
  @Type(() => Date)
  @IsDate({ message: 'Please provide a valid date.' })
  @IsNotEmpty({ message: 'Date is required.' })
  date: Date;

  @IsEnum(GlucoseSlot, {
    message: 'Please select a valid time slot.',
  })
  @IsNotEmpty({ message: 'Time slot is required.' })
  slot: GlucoseSlot;

  @IsInt({ message: 'Glucose value must be a whole number.' })
  @IsNotEmpty({ message: 'Please enter a glucose value.' })
  @Min(40, { message: 'Value must be between 40 and 600 mg/dl.' })
  @Max(600, { message: 'Value must be between 40 and 600 mg/dl.' })
  value: number;
}

export class UpdateGlucoseDto {
  @IsInt({ message: 'Glucose value must be a whole number.' })
  @IsNotEmpty({ message: 'Please enter a glucose value.' })
  @Min(40, { message: 'Value must be between 40 and 600 mg/dl.' })
  @Max(600, { message: 'Value must be between 40 and 600 mg/dl.' })
  value: number;
}