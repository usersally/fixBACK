import { Model } from 'mongoose';
import { ForumPostDocument } from './forum-post.schema';
import { ForumReplyDocument } from './forum-reply.schema';
import { CreatePostDto, UpdatePostDto, CreateReplyDto, UpdateReplyDto } from './dto/forum.dto';
import { Role } from '../common/enums';
export declare class ForumService {
    private postModel;
    private replyModel;
    constructor(postModel: Model<ForumPostDocument>, replyModel: Model<ForumReplyDocument>);
    findAllPosts(): Promise<ForumPostDocument[]>;
    findOnePost(id: string): Promise<ForumPostDocument & {
        replies: ForumReplyDocument[];
    }>;
    createPost(dto: CreatePostDto, userId: string): Promise<ForumPostDocument>;
    updatePost(id: string, dto: UpdatePostDto, userId: string, role: Role): Promise<ForumPostDocument>;
    removePost(id: string, userId: string, role: Role): Promise<void>;
    createReply(postId: string, dto: CreateReplyDto, userId: string): Promise<ForumReplyDocument>;
    updateReply(id: string, dto: UpdateReplyDto, userId: string, role: Role): Promise<ForumReplyDocument>;
    removeReply(id: string, userId: string, role: Role): Promise<void>;
}
