import {
  Controller,
  Request,
  Post,
  UseGuards,
  Body,
  Get,
} from '@nestjs/common';
import { AuthService, AuthTokens, JwtPayload } from '../services/auth.service';
import { LocalAuthGuard } from '../guards/local-auth.guard';
import { LoginDto } from '../dto/login.dto';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { ApiTags, ApiOperation, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { JwtRefreshGuard } from '../guards/jwt-refresh.guard';
import { UsersService } from '../services/users.service';
import { User } from '../entities/user.entity';

interface RequestWithUser extends Request {
  user: Omit<User, 'password'>;
}

interface RequestWithJwtPayload extends Request {
  user: JwtPayload;
}

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @ApiOperation({ summary: 'Login a user' })
  @ApiBody({ type: LoginDto })
  login(@Request() req: RequestWithUser): AuthTokens {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('userInfo')
  @ApiOperation({ summary: 'Get data from the logged user' })
  @ApiBearerAuth()
  userInfo(@Request() req: RequestWithJwtPayload) {
    return this.authService.getUserInfo(req.user.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Post('change-password')
  @ApiOperation({ summary: 'Change password for the logged user' })
  @ApiBearerAuth()
  async changePassword(
    @Request() req: RequestWithJwtPayload,
    @Body() body: ChangePasswordDto,
  ) {
    await this.usersService.changePassword(
      req.user.sub,
      body.oldPassword,
      body.newPassword,
    );
    return { message: 'Password changed successfully' };
  }

  @UseGuards(JwtRefreshGuard)
  @Post('refresh')
  @ApiOperation({ summary: 'Refresh the access token' })
  @ApiBearerAuth()
  refresh(@Request() req: RequestWithJwtPayload): AuthTokens {
    return this.authService.refreshToken(req.user);
  }
}
