import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Users } from './entities/users.entity';
import { LoginUserDto } from './dto/login-user.dto';
import { CreateUserDto } from './dto/create-user.dto';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private userRepo: Repository<Users>,
  ) {}

  async register(dto: CreateUserDto) {
    const existingUser = await this.userRepo.findOne({
      where: { email: dto.email },
    });
console.log("existingUser :::",existingUser);

    if (existingUser) {
      throw new UnauthorizedException('Email already registered');
    }
    const newUser = this.userRepo.create({
      name: dto.name,
      email: dto.email,
      password: dto.password,
      age: dto.age,
    });

    const savedUser = await this.userRepo.save(newUser);

    return {
      message: 'User registered successfully',
      userId: savedUser.id,
      email: savedUser.email,
    };
  }
  
  async login(dto: LoginUserDto) {
    const user = await this.userRepo.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const IsPassword = await this.userRepo.findOne({
      where: {password:dto.password}
    });
    if(!IsPassword){
      throw new UnauthorizedException('Invalid email or password');
    }
    return {
      message: 'Login successful',
      userId: user.id,
      email: user.email,
    };
  }
}



   

