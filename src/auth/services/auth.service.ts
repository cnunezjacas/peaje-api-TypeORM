import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { ConfigService } from '@nestjs/config';

export class JwtPayload {
  name: string;
  username: string;
  sub: string;
}

export class AuthTokens {
  access_token: string;
  refresh_token: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(
    username: string,
    pass: string,
  ): Promise<Omit<User, 'password'> | null> {
    const user = await this.usersService.findOneWithPassword(username);
    if (user && (await bcrypt.compare(pass, user.password))) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  login(user: Omit<User, 'password'>): AuthTokens {
    const payload: JwtPayload = {
      name: user.name,
      username: user.username,
      sub: user.id,
    };
    return {
      access_token: this.jwtService.sign({ ...payload }),
      refresh_token: this.jwtService.sign(
        { ...payload },
        {
          expiresIn: (this.configService.get<string>(
            'JWT_REFRESH_EXPIRES_IN',
          ) || '7d') as any,
        },
      ),
    };
  }

  refreshToken(user: JwtPayload): AuthTokens {
    const payload: JwtPayload = {
      name: user.name,
      username: user.username,
      sub: user.sub,
    };
    return {
      access_token: this.jwtService.sign({ ...payload }),
      refresh_token: this.jwtService.sign(
        { ...payload },
        {
          expiresIn: (this.configService.get<string>(
            'JWT_REFRESH_EXPIRES_IN',
          ) || '7d') as any,
        },
      ),
    };
  }

  async getUserInfo(userId: string): Promise<Omit<User, 'password'>> {
    const user = await this.usersService.findOneById(userId);
    if (!user) throw new NotFoundException(`User with ID ${userId} not found`);
    const { password, ...result } = user;
    void password;
    return result;
  }
}
