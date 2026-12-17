
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Name must be a valid string.' })
  @IsNotEmpty({ message: 'Please enter your name.' })
  @MaxLength(100, { message: 'Name cannot exceed 100 characters.' })
  name: string;

  @IsEmail({}, { message: 'Please enter a valid email address.' })
  @IsNotEmpty({ message: 'Please enter your email address.' })
  @MaxLength(150, { message: 'Email cannot exceed 150 characters.' })
  email: string;

  @IsString({ message: 'Password must be a valid string.' })
  @IsNotEmpty({ message: 'Please enter your password.' })
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  @MaxLength(255, { message: 'Password cannot exceed 255 characters.' })
  password: string;
}

export class LoginUserDto {
  @IsEmail({}, { message: 'Please enter a valid email address.' })
  @IsNotEmpty({ message: 'Please enter your email address.' })
  @MaxLength(150, { message: 'Email cannot exceed 150 characters.' })
  email: string;

  @IsString({ message: 'Password must be a valid string.' })
  @IsNotEmpty({ message: 'Please enter your password.' })
  @MaxLength(255, { message: 'Password cannot exceed 255 characters.' })
  password: string;
}
