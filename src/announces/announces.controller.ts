import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { AnnouncesService } from './announces.service';
import {
  CreateAnnounceDto,
  FilterAnnounceDto,
  UpdateAnnounceDto,
  UpdateStatusDto,
} from './dto/announce.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { GetUser } from '../common/decorators/get-user.decorator';
import { Role } from '../common/enums';

// ─── Public & User routes ───────────────────────────────────────────────────

@ApiTags('Announces')
@Controller('announces')
export class AnnouncesController {
  constructor(private readonly announcesService: AnnouncesService) {}

  @Get()
  @ApiOperation({ summary: 'Liste des annonces approuvées avec filtres (public)' })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'wilaya', required: false })
  @ApiQuery({ name: 'commune', required: false })
  @ApiQuery({ name: 'minPrice', required: false, type: Number })
  @ApiQuery({ name: 'maxPrice', required: false, type: Number })
  findAll(@Query() filters: FilterAnnounceDto) {
    return this.announcesService.findAll(filters);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une annonce approuvée (public)' })
  findOne(@Param('id') id: string) {
    return this.announcesService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer une annonce (status: pending par défaut)' })
  create(@Body() dto: CreateAnnounceDto, @GetUser('_id') userId: string) {
    return this.announcesService.create(dto, userId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Modifier son annonce' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAnnounceDto,
    @GetUser('_id') userId: string,
    @GetUser('role') role: Role,
  ) {
    return this.announcesService.update(id, dto, userId, role);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer son annonce' })
  remove(
    @Param('id') id: string,
    @GetUser('_id') userId: string,
    @GetUser('role') role: Role,
  ) {
    return this.announcesService.remove(id, userId, role);
  }
}

// ─── Admin routes ────────────────────────────────────────────────────────────

@ApiTags('Admin — Announces')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin/announces')
export class AdminAnnouncesController {
  constructor(private readonly announcesService: AnnouncesService) {}

  @Get()
  @ApiOperation({ summary: '[Admin] Toutes les annonces (incl. pending & rejected)' })
  findAll() {
    return this.announcesService.findAllAdmin();
  }

  @Patch(':id/status')
  @ApiOperation({ summary: '[Admin] Approuver ou rejeter une annonce' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.announcesService.updateStatus(id, dto);
  }
}
