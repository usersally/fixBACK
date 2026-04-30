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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnnounceSchema = exports.Announce = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const enums_1 = require("../common/enums");
let Announce = class Announce {
};
exports.Announce = Announce;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Announce.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Announce.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Announce.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Announce.prototype, "wilaya", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Announce.prototype, "commune", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], enum: enums_1.Category, required: true }),
    __metadata("design:type", Array)
], Announce.prototype, "categories", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], Announce.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: enums_1.AnnounceStatus, default: enums_1.AnnounceStatus.PENDING }),
    __metadata("design:type", String)
], Announce.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Announce.prototype, "userId", void 0);
exports.Announce = Announce = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Announce);
exports.AnnounceSchema = mongoose_1.SchemaFactory.createForClass(Announce);
exports.AnnounceSchema.index({ status: 1, wilaya: 1, categories: 1, price: 1 });
//# sourceMappingURL=announce.schema.js.map