import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schema/users.schema';
import { Model } from 'mongoose';
import bcrypt from 'node_modules/bcryptjs';
import jwt from 'jsonwebtoken';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/regist.dto';
import dotenv from 'dotenv';
dotenv.config();

interface JwtPayload {
  name: string;
  email: string;
  role: string;
}

@Injectable()
export class AuthService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async registr(registerDto: RegisterDto) {
    try {
      const existingUser = await this.userModel.findOne({
        email: registerDto.email,
      });
      if (existingUser) {
        throw new ConflictException('User alreade exist');
      }
      const hashed = await bcrypt.hash(registerDto.password, 10);
      const user = new this.userModel({ ...registerDto, password: hashed });
      return user.save();
    } catch (erro) {
      console.log('error in regist', erro);
    }
  }

  async login(loginDto: LoginDto) {
    const user = await this.userModel.findOne({ email: loginDto.email });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isMatch = await bcrypt.compare(loginDto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    const payload: JwtPayload = {
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: '1h',
    });

    return { token };
  }
}
