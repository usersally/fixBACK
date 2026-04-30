import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FavoritesService } from './favorites.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';

@ApiTags('Favorites')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  @ApiOperation({ summary: 'Mes annonces favorites' })
  findMyFavorites(@GetUser('_id') userId: string) {
    return this.favoritesService.findByUser(userId);
  }

  @Post(':announceId')
  @ApiOperation({ summary: 'Ajouter une annonce aux favoris' })
  add(@Param('announceId') announceId: string, @GetUser('_id') userId: string) {
    return this.favoritesService.add(announceId, userId);
  }

  @Delete(':announceId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Retirer une annonce des favoris' })
  remove(@Param('announceId') announceId: string, @GetUser('_id') userId: string) {
    return this.favoritesService.remove(announceId, userId);
  }
}
