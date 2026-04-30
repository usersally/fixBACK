import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'Comment trouver un bon plombier à Oran ?' })
  @IsString() @IsNotEmpty() title: string;

  @ApiProperty({ example: 'Je cherche un plombier fiable pour une réparation urgente...' })
  @IsString() @MinLength(10) content: string;
}

export class UpdatePostDto extends PartialType(CreatePostDto) {}

export class CreateReplyDto {
  @ApiProperty({ example: 'Je recommande de consulter les annonces de la catégorie Plomberie.' })
  @IsString() @MinLength(2) content: string;
}

export class UpdateReplyDto {
  @ApiPropertyOptional()
  @IsString() @MinLength(2) content: string;
}
