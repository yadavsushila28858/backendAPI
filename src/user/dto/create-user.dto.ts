import { IsEmail, IsNotEmpty, IsNumber, MinLength } from 'class-validator';

export class CreateUserDto {
 name: string;
  email: string;
  password: string;
  age: number;
}
