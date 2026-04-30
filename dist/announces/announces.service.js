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
exports.AnnouncesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const announce_schema_1 = require("./announce.schema");
const enums_1 = require("../common/enums");
let AnnouncesService = class AnnouncesService {
    constructor(announceModel) {
        this.announceModel = announceModel;
    }
    async findAll(filters) {
        const query = { status: enums_1.AnnounceStatus.APPROVED };
        if (filters.category)
            query.categories = filters.category;
        if (filters.wilaya)
            query.wilaya = new RegExp(filters.wilaya, 'i');
        if (filters.commune)
            query.commune = new RegExp(filters.commune, 'i');
        if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
            query.price = {};
            if (filters.minPrice !== undefined)
                query.price.$gte = filters.minPrice;
            if (filters.maxPrice !== undefined)
                query.price.$lte = filters.maxPrice;
        }
        return this.announceModel
            .find(query)
            .populate('userId', 'name email phone')
            .sort({ createdAt: -1 });
    }
    async findOne(id) {
        const announce = await this.announceModel
            .findOne({ _id: id, status: enums_1.AnnounceStatus.APPROVED })
            .populate('userId', 'name email phone');
        if (!announce)
            throw new common_1.NotFoundException('Announce not found');
        return announce;
    }
    async create(dto, userId) {
        return this.announceModel.create({
            ...dto,
            userId: new mongoose_2.Types.ObjectId(userId),
            status: enums_1.AnnounceStatus.PENDING,
        });
    }
    async update(id, dto, userId, role) {
        const announce = await this.announceModel.findById(id);
        if (!announce)
            throw new common_1.NotFoundException('Announce not found');
        if (role !== enums_1.Role.ADMIN && announce.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only edit your own announces');
        }
        Object.assign(announce, dto);
        return announce.save();
    }
    async remove(id, userId, role) {
        const announce = await this.announceModel.findById(id);
        if (!announce)
            throw new common_1.NotFoundException('Announce not found');
        if (role !== enums_1.Role.ADMIN && announce.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own announces');
        }
        await announce.deleteOne();
    }
    async findAllAdmin() {
        return this.announceModel
            .find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });
    }
    async updateStatus(id, dto) {
        const announce = await this.announceModel.findByIdAndUpdate(id, { status: dto.status }, { new: true });
        if (!announce)
            throw new common_1.NotFoundException('Announce not found');
        return announce;
    }
    async findById(id) {
        const announce = await this.announceModel.findById(id);
        if (!announce)
            throw new common_1.NotFoundException('Announce not found');
        return announce;
    }
    getModel() {
        return this.announceModel;
    }
};
exports.AnnouncesService = AnnouncesService;
exports.AnnouncesService = AnnouncesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(announce_schema_1.Announce.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AnnouncesService);
//# sourceMappingURL=announces.service.js.map