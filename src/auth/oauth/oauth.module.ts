import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { OAuthClient } from '../entities/oauth-client.entity';
import { OAuthAuthorizationCode } from '../entities/oauth-authorization-code.entity';
import { OAuthToken } from '../entities/oauth-token.entity';
import { User } from '../entities/user.entity';
import { OAuthModelService } from './oauth-model.service';
import { OAuthService } from './oauth.service';
import { OAuthController } from './oauth.controller';
import { OAuthBearerStrategy } from '../strategies/oauth-bearer.strategy';
import { OAuthScopesGuard } from '../guards/oauth-scopes.guard';

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    TypeOrmModule.forFeature([
      OAuthClient,
      OAuthAuthorizationCode,
      OAuthToken,
      User,
    ]),
  ],
  providers: [
    OAuthModelService,
    OAuthService,
    OAuthBearerStrategy,
    OAuthScopesGuard,
  ],
  controllers: [OAuthController],
  exports: [
    OAuthModelService,
    OAuthService,
    OAuthBearerStrategy,
    OAuthScopesGuard,
  ],
})
export class OAuthModule {}
