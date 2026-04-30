import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private usersService: UsersService,
    private config: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get<string>('JWT_SECRET') || 'fixit-secret',
    });
  }

  async validate(payload: JwtPayload) {
    console.log(`[JwtStrategy] Validating token for sub: ${payload.sub}`);
    const user = await this.usersService.findById(payload.sub);
    
    if (!user) {
      console.log(`[JwtStrategy] Validation failed: User not found for sub: ${payload.sub}`);
      throw new UnauthorizedException();
    }

    console.log(`[JwtStrategy] Validation successful for user: ${user.email} (Role: ${user.role})`);
    return { _id: user._id, email: user.email, role: user.role, name: user.name };
  }
}
