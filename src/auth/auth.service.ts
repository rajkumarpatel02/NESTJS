import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { Types } from 'mongoose';


@Injectable()
export class AuthService {
constructor(private userService: UserService, private jwtService: JwtService) {}


async register(createUserDto: CreateUserDto) {
const existing = await this.userService.findByEmail(createUserDto.email);
if (existing) throw new UnauthorizedException('Email already registered');


const hashed = await bcrypt.hash(createUserDto.password, 10);
const user = await this.userService.create({ ...createUserDto, password: hashed });


const payload = {
  sub: (user._id as Types.ObjectId).toString(),
  email: user.email,
  roles: user.roles,
};



return { message : 'register successfull' , access_token: this.jwtService.sign(payload) };
}


async login(email: string, password: string) {
const user = await this.userService.findByEmail(email);
if (!user) throw new UnauthorizedException('Invalid credentials');


const match = await bcrypt.compare(password, user.password);
if (!match) throw new UnauthorizedException('Invalid credentials');


const payload = {
  sub: (user._id as Types.ObjectId).toString(),
  email: user.email,
  roles: user.roles, // make sure this exists
  name: user.name
};
return { message : 'login successfull ', access_token: this.jwtService.sign(payload) };
}

async validateUserById(id: string) {
  const user = await this.userService.findById(id);
  if (!user) throw new UnauthorizedException('Invalid token');
  return user;
}

}