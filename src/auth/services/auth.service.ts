import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneWithPassword(username);
    if (user && (await bcrypt.compare(pass, user.password))) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  login(user: any) {
    const payload = {
      name: user.name as string,
      username: user.username as string,
      sub: user.id as string,
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async getUserInfo(userId: string): Promise<Omit<User, 'password'>> {
    const user = await this.usersService.findOneById(userId);
    if (!user) throw new NotFoundException(`User with ID ${userId} not found`);
    const { password, ...result } = user;
    return result;
  }
}
