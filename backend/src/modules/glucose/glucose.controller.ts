
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
} from '@nestjs/common';

import { Authorize } from '../../core/decorator/authorize.decorator.js';
import { AbstractGlucoseService } from './abstract/glucose.service.abstract.js';

import {
  CreateGlucoseDto,
  UpdateGlucoseDto,
} from './dto/glucose.dto.js';

@Controller('glucose')
@Authorize()
export class GlucoseController {
  constructor(
    private readonly _glucoseService: AbstractGlucoseService,
  ) {}

  @Post()
  async createReading(
    @Req() req: any,
    @Body() data: CreateGlucoseDto,
  ) {
    return await this._glucoseService.createReading(
      req.user.userId,
      data,
    );
  }

  @Get()
  async getAllReadings(@Req() req: any) {
    return await this._glucoseService.getAllReadings(
      req.user.userId,
    );
  }

  @Get('daily')
async getReadingsByDate(
  @Req() req: any,
  @Query('date') date: string,
) {
  return await this._glucoseService.getReadingsByDate(
    req.user.userId,
    new Date(`${date}T00:00:00`),
  );
}

  @Get('reports')
  async getReports(
    @Req() req: any,
    @Query('date') selectedDate: string,
  ) {
    return await this._glucoseService.getReports(
      req.user.userId,
      selectedDate,
    );
  }

  @Put(':readingId')
  async updateReading(
    @Req() req: any,
    @Param('readingId', ParseIntPipe) readingId: number,
    @Body() data: UpdateGlucoseDto,
  ) {
    return await this._glucoseService.updateReading(
      req.user.userId,
      readingId,
      data,
    );
  }

  @Delete(':readingId')
  async deleteReading(
    @Req() req: any,
    @Param('readingId', ParseIntPipe) readingId: number,
  ) {
    return await this._glucoseService.deleteReading(
      req.user.userId,
      readingId,
    );
  }
}
