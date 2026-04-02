import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
import type { Request } from 'express';
import { OAuthModelService } from '../oauth/oauth-model.service';

export interface OAuthBearerUser {
  tokenId: string;
  clientId: string;
  clientDbId?: string;
  userId: string | null;
  username: string | null;
  scope: string[];
  accessToken: string;
}

@Injectable()
export class OAuthBearerStrategy extends PassportStrategy(
  Strategy,
  'oauth-bearer',
) {
  constructor(private readonly model: OAuthModelService) {
    super();
  }

  async validate(req: Request): Promise<OAuthBearerUser> {
    const authorization = req.headers['authorization'];

    if (!authorization) {
      throw new UnauthorizedException('Authorization header is missing');
    }

    const [scheme, token] = authorization.split(' ');

    if (scheme?.toLowerCase() !== 'bearer' || !token) {
      throw new UnauthorizedException(
        'Invalid authorization scheme, expected Bearer token',
      );
    }

    const tokenData = await this.model.getAccessToken(token);

    if (!tokenData) {
      throw new UnauthorizedException('Invalid or expired access token');
    }

    const now = new Date();
    if (
      tokenData.accessTokenExpiresAt instanceof Date &&
      tokenData.accessTokenExpiresAt <= now
    ) {
      throw new UnauthorizedException('Access token has expired');
    }

    const scope = Array.isArray(tokenData.scope)
      ? tokenData.scope
      : tokenData.scope
        ? String(tokenData.scope).split(' ')
        : [];

    const client = tokenData.client as { id?: string; dbId?: string };
    const user = tokenData.user as {
      id?: string;
      username?: string;
    };

    return {
      tokenId: token,
      accessToken: token,
      clientId: client.id ?? '',
      clientDbId: client.dbId,
      userId: user.id ?? null,
      username: user.username ?? null,
      scope,
    };
  }
}
