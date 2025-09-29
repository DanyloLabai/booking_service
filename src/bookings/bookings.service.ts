import {
  Injectable,
  ConflictException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Booking, BookingDocument } from './schema/booking.schema';
import { CreateBookingDto } from './dto/createBockind.dto';
import { UpdateBookingDto } from './dto/updateBoking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
  ) {}

  async create(dto: CreateBookingDto) {
    try {
      const start = new Date(dto.startTime);

      const conflict = await this.bookingModel.findOne({
        room: new Types.ObjectId(dto.roomId),
        startTime: start,
      });
      if (conflict) throw new ConflictException('This time is already booked');

      return await this.bookingModel.create({
        room: new Types.ObjectId(dto.roomId),
        user: new Types.ObjectId(dto.userId),
        startTime: start,
        description: dto.description,
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      throw new InternalServerErrorException('Could not create booking');
    }
  }

  async update(id: string, dto: UpdateBookingDto) {
    try {
      const booking = await this.bookingModel.findById(id);
      if (!booking) throw new NotFoundException('Booking not found');

      if (dto.startTime) {
        const start = new Date(dto.startTime);

        const conflict = await this.bookingModel.findOne({
          _id: { $ne: id },
          room: booking.room,
          startTime: start,
        });
        if (conflict)
          throw new ConflictException('This time is already booked');

        booking.startTime = start;
      }

      if (dto.description !== undefined) booking.description = dto.description;

      return await booking.save();
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof ConflictException
      )
        throw error;
      console.error('Error updating booking:', error);
      throw new InternalServerErrorException('Could not update booking');
    }
  }

  async delete(id: string) {
    try {
      const booking = await this.bookingModel.findByIdAndDelete(id);
      if (!booking) throw new NotFoundException('Booking not found');
      return booking;
    } catch (error) {
      console.error('Error deleting booking:', error);
      throw new InternalServerErrorException('Could not delete booking');
    }
  }

  async findAll() {
    return this.bookingModel
      .find()
      .populate('room', 'name')
      .populate('user', 'name email');
  }
}
