import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateCommunityDto {
  @IsString() @MinLength(2)
  name: string;

  @IsOptional() @IsString()
  description?: string;

  @IsOptional() @IsIn(['public', 'private', 'hybrid'])
  type?: 'public' | 'private' | 'hybrid';

  @IsString() @MinLength(1)
  userId: string;
}