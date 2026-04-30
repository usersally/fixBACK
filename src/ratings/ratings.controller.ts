import {
  Controller,
  Post,
  Patch,
  Delete,
  Get,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RatingsService } from './ratings.service';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';

@ApiTags('Ratings')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @Post(':announceId')
  @ApiOperation({ summary: 'Noter une annonce (1–5)' })
  create(
    @Param('announceId') announceId: string,
    @GetUser('_id') userId: string,
    @Body() dto: CreateRatingDto,
  ) {
    return this.ratingsService.create(announceId, userId, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier sa note' })
  update(
    @Param('id') id: string,
    @GetUser('_id') userId: string,
    @Body() dto: UpdateRatingDto,
  ) {
    return this.ratingsService.update(id, userId, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer sa note' })
  remove(@Param('id') id: string, @GetUser('_id') userId: string) {
    return this.ratingsService.remove(id, userId);
  }

  @Get('announce/:announceId/stats')
  @ApiOperation({ summary: 'Moyenne et nombre de notes d\'une annonce' })
  getStats(@Param('announceId') announceId: string) {
    return this.ratingsService.getAnnounceStats(announceId);
  }
}
