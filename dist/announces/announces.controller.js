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
exports.AdminAnnouncesController = exports.AnnouncesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const announces_service_1 = require("./announces.service");
const announce_dto_1 = require("./dto/announce.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const get_user_decorator_1 = require("../common/decorators/get-user.decorator");
const enums_1 = require("../common/enums");
let AnnouncesController = class AnnouncesController {
    constructor(announcesService) {
        this.announcesService = announcesService;
    }
    findAll(filters) {
        return this.announcesService.findAll(filters);
    }
    findOne(id) {
        return this.announcesService.findOne(id);
    }
    create(dto, userId) {
        return this.announcesService.create(dto, userId);
    }
    update(id, dto, userId, role) {
        return this.announcesService.update(id, dto, userId, role);
    }
    remove(id, userId, role) {
        return this.announcesService.remove(id, userId, role);
    }
};
exports.AnnouncesController = AnnouncesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Liste des annonces approuvées avec filtres (public)' }),
    (0, swagger_1.ApiQuery)({ name: 'category', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'wilaya', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'commune', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'minPrice', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'maxPrice', required: false, type: Number }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [announce_dto_1.FilterAnnounceDto]),
    __metadata("design:returntype", void 0)
], AnnouncesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Détail d\'une annonce approuvée (public)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AnnouncesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer une annonce (status: pending par défaut)' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)('_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [announce_dto_1.CreateAnnounceDto, String]),
    __metadata("design:returntype", void 0)
], AnnouncesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Modifier son annonce' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)('_id')),
    __param(3, (0, get_user_decorator_1.GetUser)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, announce_dto_1.UpdateAnnounceDto, String, String]),
    __metadata("design:returntype", void 0)
], AnnouncesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer son annonce' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)('_id')),
    __param(2, (0, get_user_decorator_1.GetUser)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], AnnouncesController.prototype, "remove", null);
exports.AnnouncesController = AnnouncesController = __decorate([
    (0, swagger_1.ApiTags)('Announces'),
    (0, common_1.Controller)('announces'),
    __metadata("design:paramtypes", [announces_service_1.AnnouncesService])
], AnnouncesController);
let AdminAnnouncesController = class AdminAnnouncesController {
    constructor(announcesService) {
        this.announcesService = announcesService;
    }
    findAll() {
        return this.announcesService.findAllAdmin();
    }
    updateStatus(id, dto) {
        return this.announcesService.updateStatus(id, dto);
    }
};
exports.AdminAnnouncesController = AdminAnnouncesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: '[Admin] Toutes les annonces (incl. pending & rejected)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminAnnouncesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, swagger_1.ApiOperation)({ summary: '[Admin] Approuver ou rejeter une annonce' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, announce_dto_1.UpdateStatusDto]),
    __metadata("design:returntype", void 0)
], AdminAnnouncesController.prototype, "updateStatus", null);
exports.AdminAnnouncesController = AdminAnnouncesController = __decorate([
    (0, swagger_1.ApiTags)('Admin — Announces'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(enums_1.Role.ADMIN),
    (0, common_1.Controller)('admin/announces'),
    __metadata("design:paramtypes", [announces_service_1.AnnouncesService])
], AdminAnnouncesController);
//# sourceMappingURL=announces.controller.js.map