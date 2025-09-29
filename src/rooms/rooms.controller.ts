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
import { JwtAuthGuard } from 'src/auth/guard/jwt_guard';
import { RoomsService } from './rooms.service';
import { RoomDto } from './dto/createRoom.dto';

@Controller('rooms')
@UseGuards(JwtAuthGuard)
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  async create(@Body() body: RoomDto) {
    return await this.roomsService.create(body);
  }

  @Get()
  async findAll() {
    return await this.roomsService.findAll();
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.roomsService.delete(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: RoomDto) {
    return this.roomsService.updateRoom(id, body);
  }

  @Post(':id/users')
  async addUserToRoom(
    @Param('id') roomId: string,
    @Body() body: { userId: string },
  ) {
    return await this.roomsService.addUserToRoom(roomId, body.userId);
  }
}
