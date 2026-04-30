import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ForumPost, ForumPostDocument } from './forum-post.schema';
import { ForumReply, ForumReplyDocument } from './forum-reply.schema';
import {
  CreatePostDto,
  UpdatePostDto,
  CreateReplyDto,
  UpdateReplyDto,
} from './dto/forum.dto';
import { Role } from '../common/enums';

@Injectable()
export class ForumService {
  constructor(
    @InjectModel(ForumPost.name) private postModel: Model<ForumPostDocument>,
    @InjectModel(ForumReply.name) private replyModel: Model<ForumReplyDocument>,
  ) {}

  // ── Posts ────────────────────────────────────────────────────────────────

  // PUBLIC — anyone can read
  async findAllPosts(): Promise<ForumPostDocument[]> {
    return this.postModel
      .find()
      .populate('userId', 'name')
      .sort({ createdAt: -1 });
  }

  async findOnePost(id: string): Promise<ForumPostDocument & { replies: ForumReplyDocument[] }> {
    const post = await this.postModel
      .findById(id)
      .populate('userId', 'name');
    if (!post) throw new NotFoundException('Post not found');

    const replies = await this.replyModel
      .find({ postId: new Types.ObjectId(id) })
      .populate('userId', 'name')
      .sort({ createdAt: 1 });

    return Object.assign(post.toObject(), { replies }) as any;
  }

  // AUTH — registered users only
  async createPost(dto: CreatePostDto, userId: string): Promise<ForumPostDocument> {
    return this.postModel.create({
      ...dto,
      userId: new Types.ObjectId(userId),
    });
  }

  async updatePost(id: string, dto: UpdatePostDto, userId: string, role: Role): Promise<ForumPostDocument> {
    const post = await this.postModel.findById(id);
    if (!post) throw new NotFoundException('Post not found');
    if (role !== Role.ADMIN && post.userId.toString() !== userId) {
      throw new ForbiddenException('You can only edit your own posts');
    }
    Object.assign(post, dto);
    return post.save();
  }

  async removePost(id: string, userId: string, role: Role): Promise<void> {
    const post = await this.postModel.findById(id);
    if (!post) throw new NotFoundException('Post not found');
    if (role !== Role.ADMIN && post.userId.toString() !== userId) {
      throw new ForbiddenException('You can only delete your own posts');
    }
    await post.deleteOne();
    // Cascade: remove all replies for this post
    await this.replyModel.deleteMany({ postId: new Types.ObjectId(id) });
  }

  // ── Replies ───────────────────────────────────────────────────────────────

  async createReply(postId: string, dto: CreateReplyDto, userId: string): Promise<ForumReplyDocument> {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    return this.replyModel.create({
      postId: new Types.ObjectId(postId),
      content: dto.content,
      userId: new Types.ObjectId(userId),
    });
  }

  async updateReply(id: string, dto: UpdateReplyDto, userId: string, role: Role): Promise<ForumReplyDocument> {
    const reply = await this.replyModel.findById(id);
    if (!reply) throw new NotFoundException('Reply not found');
    if (role !== Role.ADMIN && reply.userId.toString() !== userId) {
      throw new ForbiddenException('You can only edit your own replies');
    }
    reply.content = dto.content;
    return reply.save();
  }

  async removeReply(id: string, userId: string, role: Role): Promise<void> {
    const reply = await this.replyModel.findById(id);
    if (!reply) throw new NotFoundException('Reply not found');
    if (role !== Role.ADMIN && reply.userId.toString() !== userId) {
      throw new ForbiddenException('You can only delete your own replies');
    }
    await reply.deleteOne();
  }
}
