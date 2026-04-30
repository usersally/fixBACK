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
exports.RatingsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rating_schema_1 = require("./rating.schema");
const announces_service_1 = require("../announces/announces.service");
let RatingsService = class RatingsService {
    constructor(ratingModel, announcesService) {
        this.ratingModel = ratingModel;
        this.announcesService = announcesService;
    }
    async create(announceId, userId, dto) {
        await this.announcesService.findById(announceId);
        const existing = await this.ratingModel.findOne({
            announceId: new mongoose_2.Types.ObjectId(announceId),
            userId: new mongoose_2.Types.ObjectId(userId),
        });
        if (existing)
            throw new common_1.ConflictException('You have already rated this announce');
        return this.ratingModel.create({
            announceId: new mongoose_2.Types.ObjectId(announceId),
            userId: new mongoose_2.Types.ObjectId(userId),
            value: dto.value,
        });
    }
    async update(id, userId, dto) {
        const rating = await this.ratingModel.findById(id);
        if (!rating)
            throw new common_1.NotFoundException('Rating not found');
        if (rating.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only edit your own ratings');
        }
        rating.value = dto.value;
        return rating.save();
    }
    async remove(id, userId) {
        const rating = await this.ratingModel.findById(id);
        if (!rating)
            throw new common_1.NotFoundException('Rating not found');
        if (rating.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own ratings');
        }
        await rating.deleteOne();
    }
    async getAnnounceStats(announceId) {
        const result = await this.ratingModel.aggregate([
            { $match: { announceId: new mongoose_2.Types.ObjectId(announceId) } },
            { $group: { _id: null, average: { $avg: '$value' }, count: { $sum: 1 } } },
        ]);
        if (!result.length)
            return { average: 0, count: 0 };
        return { average: Math.round(result[0].average * 10) / 10, count: result[0].count };
    }
};
exports.RatingsService = RatingsService;
exports.RatingsService = RatingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(rating_schema_1.Rating.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        announces_service_1.AnnouncesService])
], RatingsService);
//# sourceMappingURL=ratings.service.js.map