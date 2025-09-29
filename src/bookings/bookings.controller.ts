import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/createBockind.dto';
import { UpdateBookingDto } from './dto/updateBoking.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt_guard';
import { Roles } from 'src/auth/guard/roles.decorator';
import { RolesGuard } from 'src/auth/guard/roles.guard';

@Controller('bookings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}
  @Roles('Admin')
  @Post()
  async create(@Body() dto: CreateBookingDto) {
    return await this.bookingsService.create(dto);
  }

  @Get()
  async getAll() {
    return await this.bookingsService.findAll();
  }
  @Roles('Admin')
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateBookingDto) {
    return await this.bookingsService.update(id, dto);
  }
  @Roles('Admin')
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.bookingsService.delete(id);
  }
}
