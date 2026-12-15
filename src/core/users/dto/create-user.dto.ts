import { IsArray, IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString() @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsOptional() @IsString()
  bio?: string;

  @IsOptional() @IsArray() @IsString({ each: true })
  skills?: string[];

  @IsOptional() @IsString()
  education?: string;

  @IsOptional() @IsArray() @IsString({ each: true })
  interests?: string[];
}