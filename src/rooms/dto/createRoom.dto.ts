import { Types } from 'mongoose';

export class RoomDto {
  name: string;
  description?: string;
  users?: Types.ObjectId[];
  roles?: string[];
}
