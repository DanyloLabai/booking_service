import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/createBockind.dto';
import { UpdateBookingDto } from './dto/updateBoking.dto';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  async create(@Body() dto: CreateBookingDto) {
    return await this.bookingsService.create(dto);
  }

  @Get()
  async getAll() {
    return await this.bookingsService.findAll();
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateBookingDto) {
    return await this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.bookingsService.delete(id);
  }
}
