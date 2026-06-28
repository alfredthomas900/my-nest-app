import { IsString, IsNotEmpty, IsEmail, IsNumber, MinLength, MaxLength, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsOptional()
  id!: number;

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(50)
  name!: string;

  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email!: string;
}
