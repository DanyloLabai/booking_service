import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Room, RoomDocument } from './schema/room.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from 'src/auth/schema/users.schema';

@Injectable()
export class RoomsService {
  constructor(
    @InjectModel(Room.name) private roomModel: Model<RoomDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async create(data: Partial<Room>) {
    try {
      return await this.roomModel.create(data);
    } catch (error: unknown) {
      if (error instanceof Error) console.error(error.message);
      throw new InternalServerErrorException('Could not create room');
    }
  }

  async findAll() {
    return await this.roomModel.find().populate('users', 'name email role');
  }

  async updateRoom(id: string, data: Partial<Room>) {
    return await this.roomModel.findByIdAndUpdate(id, data);
  }

  async delete(id: string) {
    return this.roomModel.findByIdAndDelete(id);
  }

  async addUserToRoom(roomId: string, userId: string) {
    try {
      const room = await this.roomModel.findById(roomId);
      if (!room) throw new NotFoundException('Room not found');

      const user = await this.userModel.findById(userId);
      if (!user) throw new NotFoundException('User not found');
      room.users.push(new Types.ObjectId(userId));
      room.roles.push(user.role);
      return room.save();
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error adding user to room:', error.message);
      } else {
        console.error('Error adding user to room:', String(error));
      }
      throw new InternalServerErrorException('Error in adding user to room');
    }
  }
}
