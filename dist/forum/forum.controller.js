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
exports.ForumRepliesController = exports.ForumPostsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const forum_service_1 = require("./forum.service");
const forum_dto_1 = require("./dto/forum.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const get_user_decorator_1 = require("../common/decorators/get-user.decorator");
const enums_1 = require("../common/enums");
let ForumPostsController = class ForumPostsController {
    constructor(forumService) {
        this.forumService = forumService;
    }
    findAll() {
        return this.forumService.findAllPosts();
    }
    findOne(id) {
        return this.forumService.findOnePost(id);
    }
    create(dto, userId) {
        return this.forumService.createPost(dto, userId);
    }
    update(id, dto, userId, role) {
        return this.forumService.updatePost(id, dto, userId, role);
    }
    remove(id, userId, role) {
        return this.forumService.removePost(id, userId, role);
    }
};
exports.ForumPostsController = ForumPostsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Liste de tous les posts (public)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ForumPostsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Détail d\'un post avec ses réponses (public)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ForumPostsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Publier un nouveau post (auth requis)' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)('_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [forum_dto_1.CreatePostDto, String]),
    __metadata("design:returntype", void 0)
], ForumPostsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Modifier son post' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)('_id')),
    __param(3, (0, get_user_decorator_1.GetUser)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, forum_dto_1.UpdatePostDto, String, String]),
    __metadata("design:returntype", void 0)
], ForumPostsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer son post (supprime aussi ses réponses)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)('_id')),
    __param(2, (0, get_user_decorator_1.GetUser)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ForumPostsController.prototype, "remove", null);
exports.ForumPostsController = ForumPostsController = __decorate([
    (0, swagger_1.ApiTags)('Forum — Posts'),
    (0, common_1.Controller)('forum/posts'),
    __metadata("design:paramtypes", [forum_service_1.ForumService])
], ForumPostsController);
let ForumRepliesController = class ForumRepliesController {
    constructor(forumService) {
        this.forumService = forumService;
    }
    createReply(postId, dto, userId) {
        return this.forumService.createReply(postId, dto, userId);
    }
    updateReply(id, dto, userId, role) {
        return this.forumService.updateReply(id, dto, userId, role);
    }
    removeReply(id, userId, role) {
        return this.forumService.removeReply(id, userId, role);
    }
};
exports.ForumRepliesController = ForumRepliesController;
__decorate([
    (0, common_1.Post)('posts/:postId/replies'),
    (0, swagger_1.ApiOperation)({ summary: 'Répondre à un post (auth requis)' }),
    __param(0, (0, common_1.Param)('postId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)('_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, forum_dto_1.CreateReplyDto, String]),
    __metadata("design:returntype", void 0)
], ForumRepliesController.prototype, "createReply", null);
__decorate([
    (0, common_1.Patch)('replies/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Modifier sa réponse' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)('_id')),
    __param(3, (0, get_user_decorator_1.GetUser)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, forum_dto_1.UpdateReplyDto, String, String]),
    __metadata("design:returntype", void 0)
], ForumRepliesController.prototype, "updateReply", null);
__decorate([
    (0, common_1.Delete)('replies/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer sa réponse' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)('_id')),
    __param(2, (0, get_user_decorator_1.GetUser)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ForumRepliesController.prototype, "removeReply", null);
exports.ForumRepliesController = ForumRepliesController = __decorate([
    (0, swagger_1.ApiTags)('Forum — Replies'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('forum'),
    __metadata("design:paramtypes", [forum_service_1.ForumService])
], ForumRepliesController);
//# sourceMappingURL=forum.controller.js.map