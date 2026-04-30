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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    constructor(usersService, jwtService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
    }
    async register(dto) {
        const existing = await this.usersService.findByEmail(dto.email);
        if (existing)
            throw new common_1.ConflictException('Email already in use');
        const hashed = await bcrypt.hash(dto.password, 12);
        const user = await this.usersService.create({ ...dto, password: hashed });
        const token = this.signToken(user._id.toString(), user.email, user.role);
        return { access_token: token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } };
    }
    async login(dto) {
        console.log(`[AuthService] Attempting login for email: ${dto.email}`);
        const user = await this.usersService.findByEmail(dto.email);
        if (!user) {
            console.log(`[AuthService] Login failed: User not found for email: ${dto.email}`);
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        console.log(`[AuthService] User found. Comparing passwords...`);
        const valid = await bcrypt.compare(dto.password, user.password);
        if (!valid) {
            console.log(`[AuthService] Login failed: Password mismatch for email: ${dto.email}`);
            if (!user.password.startsWith('$2')) {
                console.warn(`[AuthService] WARNING: The password for ${dto.email} in the database does not look like a bcrypt hash. It might be plain text.`);
            }
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        console.log(`[AuthService] Login successful for email: ${dto.email}`);
        const token = this.signToken(user._id.toString(), user.email, user.role);
        return { access_token: token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } };
    }
    signToken(sub, email, role) {
        return this.jwtService.sign({ sub, email, role });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map