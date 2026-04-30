import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
}
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private usersService;
    private config;
    constructor(usersService: UsersService, config: ConfigService);
    validate(payload: JwtPayload): Promise<{
        _id: import("mongoose").Types.ObjectId;
        email: string;
        role: import("../common/enums").Role;
        name: string;
    }>;
}
export {};
