import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { LoginUserDto } from './dto/login-user.dto';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  register(@Body() dto: CreateUserDto) {
  // console.log('Request Body:', dto,typeof(dto));
    
   return this.usersService.register(dto);
  }
  @Post('login')
  login(@Body() dto: LoginUserDto){
    return this.usersService.login(dto);
  }
}
