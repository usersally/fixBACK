"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForumService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const forum_post_schema_1 = require("./forum-post.schema");
const forum_reply_schema_1 = require("./forum-reply.schema");
const enums_1 = require("../common/enums");
let ForumService = class ForumService {
    constructor(postModel, replyModel) {
        this.postModel = postModel;
        this.replyModel = replyModel;
    }
    async findAllPosts() {
        return this.postModel
            .find()
            .populate('userId', 'name')
            .sort({ createdAt: -1 });
    }
    async findOnePost(id) {
        const post = await this.postModel
            .findById(id)
            .populate('userId', 'name');
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        const replies = await this.replyModel
            .find({ postId: new mongoose_2.Types.ObjectId(id) })
            .populate('userId', 'name')
            .sort({ createdAt: 1 });
        return Object.assign(post.toObject(), { replies });
    }
    async createPost(dto, userId) {
        return this.postModel.create({
            ...dto,
            userId: new mongoose_2.Types.ObjectId(userId),
        });
    }
    async updatePost(id, dto, userId, role) {
        const post = await this.postModel.findById(id);
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        if (role !== enums_1.Role.ADMIN && post.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only edit your own posts');
        }
        Object.assign(post, dto);
        return post.save();
    }
    async removePost(id, userId, role) {
        const post = await this.postModel.findById(id);
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        if (role !== enums_1.Role.ADMIN && post.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own posts');
        }
        await post.deleteOne();
        await this.replyModel.deleteMany({ postId: new mongoose_2.Types.ObjectId(id) });
    }
    async createReply(postId, dto, userId) {
        const post = await this.postModel.findById(postId);
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        return this.replyModel.create({
            postId: new mongoose_2.Types.ObjectId(postId),
            content: dto.content,
            userId: new mongoose_2.Types.ObjectId(userId),
        });
    }
    async updateReply(id, dto, userId, role) {
        const reply = await this.replyModel.findById(id);
        if (!reply)
            throw new common_1.NotFoundException('Reply not found');
        if (role !== enums_1.Role.ADMIN && reply.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only edit your own replies');
        }
        reply.content = dto.content;
        return reply.save();
    }
    async removeReply(id, userId, role) {
        const reply = await this.replyModel.findById(id);
        if (!reply)
            throw new common_1.NotFoundException('Reply not found');
        if (role !== enums_1.Role.ADMIN && reply.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own replies');
        }
        await reply.deleteOne();
    }
};
exports.ForumService = ForumService;
exports.ForumService = ForumService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(forum_post_schema_1.ForumPost.name)),
    __param(1, (0, mongoose_1.InjectModel)(forum_reply_schema_1.ForumReply.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], ForumService);
//# sourceMappingURL=forum.service.js.map