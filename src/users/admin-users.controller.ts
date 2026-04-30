import { Controller, Get, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums';
import { AnnouncesService } from '../announces/announces.service';

@ApiTags('Admin — Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminUsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly announcesService: AnnouncesService,
  ) {}

  @Get('sellers')
  @ApiOperation({ summary: '[Admin] Liste de tous les vendeurs (users ayant des annonces)' })
  findSellers() {
    return this.usersService.findAllSellers(this.announcesService.getModel());
  }
  
  @Patch('users/:id')
  @ApiOperation({ summary: '[Admin] Modifier un utilisateur' })
  updateUser(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.updateUser(id, dto);
  }
}
