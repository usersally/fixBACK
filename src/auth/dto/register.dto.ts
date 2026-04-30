import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Youcef Benali' })
  @IsString() @IsNotEmpty() name: string;

  @ApiProperty({ example: 'youcef@example.com' })
  @IsEmail() email: string;

  @ApiProperty({ example: 'password123', minLength: 6 })
  @IsString() @MinLength(6) password: string;

  @ApiProperty({ example: '0555123456' })
  @IsString() @IsNotEmpty() phone: string;
}
