import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
  Optional,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ForumService } from './forum.service';
import {
  CreatePostDto,
  UpdatePostDto,
  CreateReplyDto,
  UpdateReplyDto,
} from './dto/forum.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { Role } from '../common/enums';

// ── Posts ─────────────────────────────────────────────────────────────────────

@ApiTags('Forum — Posts')
@Controller('forum/posts')
export class ForumPostsController {
  constructor(private readonly forumService: ForumService) {}

  @Get()
  @ApiOperation({ summary: 'Liste de tous les posts (public)' })
  findAll() {
    return this.forumService.findAllPosts();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'un post avec ses réponses (public)' })
  findOne(@Param('id') id: string) {
    return this.forumService.findOnePost(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publier un nouveau post (auth requis)' })
  create(@Body() dto: CreatePostDto, @GetUser('_id') userId: string) {
    return this.forumService.createPost(dto, userId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Modifier son post' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
    @GetUser('_id') userId: string,
    @GetUser('role') role: Role,
  ) {
    return this.forumService.updatePost(id, dto, userId, role);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer son post (supprime aussi ses réponses)' })
  remove(
    @Param('id') id: string,
    @GetUser('_id') userId: string,
    @GetUser('role') role: Role,
  ) {
    return this.forumService.removePost(id, userId, role);
  }
}

// ── Replies ───────────────────────────────────────────────────────────────────

@ApiTags('Forum — Replies')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('forum')
export class ForumRepliesController {
  constructor(private readonly forumService: ForumService) {}

  @Post('posts/:postId/replies')
  @ApiOperation({ summary: 'Répondre à un post (auth requis)' })
  createReply(
    @Param('postId') postId: string,
    @Body() dto: CreateReplyDto,
    @GetUser('_id') userId: string,
  ) {
    return this.forumService.createReply(postId, dto, userId);
  }

  @Patch('replies/:id')
  @ApiOperation({ summary: 'Modifier sa réponse' })
  updateReply(
    @Param('id') id: string,
    @Body() dto: UpdateReplyDto,
    @GetUser('_id') userId: string,
    @GetUser('role') role: Role,
  ) {
    return this.forumService.updateReply(id, dto, userId, role);
  }

  @Delete('replies/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer sa réponse' })
  removeReply(
    @Param('id') id: string,
    @GetUser('_id') userId: string,
    @GetUser('role') role: Role,
  ) {
    return this.forumService.removeReply(id, userId, role);
  }
}
