import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Category } from '../../common/enums';

export class CreateAnnounceDto {
  @ApiProperty({ example: 'Plombier disponible à Oran' })
  @IsString() @IsNotEmpty() title: string;

  @ApiProperty({ example: 'Réparation fuites, installation sanitaires...' })
  @IsString() @IsNotEmpty() description: string;

  @ApiProperty({ example: '0555123456' })
  @IsString() @IsNotEmpty() phone: string;

  @ApiProperty({ example: 'Oran' })
  @IsString() @IsNotEmpty() wilaya: string;

  @ApiProperty({ example: 'Bir El Djir' })
  @IsString() @IsNotEmpty() commune: string;

  @ApiProperty({ enum: Category, isArray: true, example: [Category.PLOMBERIE] })
  @IsArray() @IsEnum(Category, { each: true }) categories: Category[];

  @ApiPropertyOptional({ example: 2500 })
  @IsOptional() @IsNumber() @Min(0) @Type(() => Number) price?: number;
}

export class UpdateAnnounceDto extends PartialType(CreateAnnounceDto) {}

export class FilterAnnounceDto {
  @ApiPropertyOptional({ enum: Category }) @IsOptional() @IsEnum(Category) category?: Category;
  @ApiPropertyOptional({ example: 'Oran' }) @IsOptional() @IsString() wilaya?: string;
  @ApiPropertyOptional({ example: 'Bir El Djir' }) @IsOptional() @IsString() commune?: string;
  @ApiPropertyOptional({ example: 500 }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0) minPrice?: number;
  @ApiPropertyOptional({ example: 5000 }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0) maxPrice?: number;
}

export class UpdateStatusDto {
  @ApiProperty({ enum: ['approved', 'rejected'] })
  @IsEnum(['approved', 'rejected']) status: 'approved' | 'rejected';
}
