import { ForumService } from './forum.service';
import { CreatePostDto, UpdatePostDto, CreateReplyDto, UpdateReplyDto } from './dto/forum.dto';
import { Role } from '../common/enums';
export declare class ForumPostsController {
    private readonly forumService;
    constructor(forumService: ForumService);
    findAll(): Promise<import("./forum-post.schema").ForumPostDocument[]>;
    findOne(id: string): Promise<import("./forum-post.schema").ForumPost & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & {
        replies: import("./forum-reply.schema").ForumReplyDocument[];
    }>;
    create(dto: CreatePostDto, userId: string): Promise<import("./forum-post.schema").ForumPostDocument>;
    update(id: string, dto: UpdatePostDto, userId: string, role: Role): Promise<import("./forum-post.schema").ForumPostDocument>;
    remove(id: string, userId: string, role: Role): Promise<void>;
}
export declare class ForumRepliesController {
    private readonly forumService;
    constructor(forumService: ForumService);
    createReply(postId: string, dto: CreateReplyDto, userId: string): Promise<import("./forum-reply.schema").ForumReplyDocument>;
    updateReply(id: string, dto: UpdateReplyDto, userId: string, role: Role): Promise<import("./forum-reply.schema").ForumReplyDocument>;
    removeReply(id: string, userId: string, role: Role): Promise<void>;
}
