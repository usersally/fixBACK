import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new ConflictException('Email already in use');

    const hashed = await bcrypt.hash(dto.password, 12);
    const user = await this.usersService.create({ ...dto, password: hashed });

    const token = this.signToken(user._id.toString(), user.email, user.role);
    return { access_token: token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } };
  }

  async login(dto: LoginDto) {
    console.log(`[AuthService] Attempting login for email: ${dto.email}`);
    const user = await this.usersService.findByEmail(dto.email);
    
    if (!user) {
      console.log(`[AuthService] Login failed: User not found for email: ${dto.email}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    console.log(`[AuthService] User found. Comparing passwords...`);
    const valid = await bcrypt.compare(dto.password, user.password);
    
    if (!valid) {
      console.log(`[AuthService] Login failed: Password mismatch for email: ${dto.email}`);
      // Check if the password in DB looks like a hash
      if (!user.password.startsWith('$2')) {
        console.warn(`[AuthService] WARNING: The password for ${dto.email} in the database does not look like a bcrypt hash. It might be plain text.`);
      }
      throw new UnauthorizedException('Invalid credentials');
    }

    console.log(`[AuthService] Login successful for email: ${dto.email}`);
    const token = this.signToken(user._id.toString(), user.email, user.role);
    return { access_token: token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } };
  }

  private signToken(sub: string, email: string, role: string): string {
    return this.jwtService.sign({ sub, email, role });
  }
}
