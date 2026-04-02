import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OAuthClient } from '../entities/oauth-client.entity';
import { OAuthAuthorizationCode } from '../entities/oauth-authorization-code.entity';
import { OAuthToken } from '../entities/oauth-token.entity';
import { User } from '../entities/user.entity';
import OAuth2Server from '@node-oauth/oauth2-server';
import * as bcrypt from 'bcrypt';

type OAuthUser = { id: string; username: string };

@Injectable()
export class OAuthModelService
  implements
    OAuth2Server.AuthorizationCodeModel,
    OAuth2Server.ClientCredentialsModel,
    OAuth2Server.RefreshTokenModel,
    OAuth2Server.PasswordModel
{
  constructor(
    @InjectRepository(OAuthClient)
    private readonly clientsRepo: Repository<OAuthClient>,
    @InjectRepository(OAuthAuthorizationCode)
    private readonly codesRepo: Repository<OAuthAuthorizationCode>,
    @InjectRepository(OAuthToken)
    private readonly tokensRepo: Repository<OAuthToken>,
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  // ───── Client ─────────────────────────────────────────────────────────────

  async getClient(
    clientId: string,
    clientSecret: string,
  ): Promise<OAuth2Server.Client | OAuth2Server.Falsey> {
    const client = await this.clientsRepo.findOne({
      where: { clientId },
      select: [
        'id',
        'clientId',
        'clientSecret',
        'redirectUris',
        'grants',
        'scopes',
      ],
    });
    if (!client) return false;

    // If clientSecret provided (non-null), verify it
    if (clientSecret && clientSecret !== client.clientSecret) {
      return false;
    }

    return {
      id: client.clientId,
      grants: client.grants,
      redirectUris: client.redirectUris,
      scopes: client.scopes,
    };
  }

  // ───── Access Token ────────────────────────────────────────────────────────

  async saveToken(
    token: OAuth2Server.Token,
    client: OAuth2Server.Client,
    user: OAuth2Server.User,
  ): Promise<OAuth2Server.Token | OAuth2Server.Falsey> {
    const dbClient = await this.clientsRepo.findOne({
      where: { clientId: client.id },
    });
    if (!dbClient) throw new UnauthorizedException('Client not found');

    const scopeStr = Array.isArray(token.scope)
      ? token.scope.join(' ')
      : (token.scope ?? undefined);

    const dbToken = this.tokensRepo.create({
      accessToken: token.accessToken,
      accessTokenExpiresAt: token.accessTokenExpiresAt,
      refreshToken: token.refreshToken ?? undefined,
      refreshTokenExpiresAt: token.refreshTokenExpiresAt ?? undefined,
      scope: scopeStr,
      clientId: dbClient.id,
      userId: (user as OAuthUser & { isClientOnly?: boolean }).isClientOnly
        ? undefined
        : ((user as OAuthUser).id ?? undefined),
    });
    await this.tokensRepo.save(dbToken);

    return {
      accessToken: token.accessToken,
      accessTokenExpiresAt: token.accessTokenExpiresAt,
      refreshToken: token.refreshToken,
      refreshTokenExpiresAt: token.refreshTokenExpiresAt,
      scope: token.scope,
      client,
      user,
    };
  }

  async getAccessToken(
    accessToken: string,
  ): Promise<OAuth2Server.Token | OAuth2Server.Falsey> {
    const token = await this.tokensRepo.findOne({ where: { accessToken } });
    if (!token) return false;

    const client = await this.clientsRepo.findOne({
      where: { id: token.clientId },
    });
    if (!client) return false;

    let user: OAuthUser = { id: '', username: '' };
    if (token.userId) {
      const u = await this.usersRepo.findOne({ where: { id: token.userId } });
      if (u) user = { id: u.id, username: u.username };
    }

    return {
      accessToken: token.accessToken,
      accessTokenExpiresAt: token.accessTokenExpiresAt,
      scope: token.scope ? [token.scope] : undefined,
      client: {
        id: client.clientId,
        dbId: client.id,
        grants: client.grants,
      } as unknown as OAuth2Server.Client,
      user,
    };
  }

  verifyScope(token: OAuth2Server.Token, scope: string[]): Promise<boolean> {
    if (!token.scope) return Promise.resolve(false);
    const tokenScopes = Array.isArray(token.scope)
      ? token.scope
      : String(token.scope).split(' ');
    return Promise.resolve(scope.every((s) => tokenScopes.includes(s)));
  }

  // ───── Authorization Code ─────────────────────────────────────────────────

  async saveAuthorizationCode(
    code: OAuth2Server.AuthorizationCode,
    client: OAuth2Server.Client,
    user: OAuth2Server.User,
  ): Promise<OAuth2Server.AuthorizationCode | OAuth2Server.Falsey> {
    const dbClient = await this.clientsRepo.findOne({
      where: { clientId: client.id },
    });
    if (!dbClient) throw new UnauthorizedException('Client not found');

    const scopeStr = Array.isArray(code.scope)
      ? code.scope.join(' ')
      : (code.scope ?? undefined);

    const dbCode = this.codesRepo.create({
      code: code.authorizationCode,
      expiresAt: code.expiresAt,
      redirectUri: code.redirectUri,
      scope: scopeStr,
      clientId: dbClient.id,
      userId: (user as OAuthUser).id ?? undefined,
    });
    await this.codesRepo.save(dbCode);

    return {
      authorizationCode: code.authorizationCode,
      expiresAt: code.expiresAt,
      redirectUri: code.redirectUri,
      scope: code.scope,
      client,
      user,
    };
  }

  async getAuthorizationCode(
    authorizationCode: string,
  ): Promise<OAuth2Server.AuthorizationCode | OAuth2Server.Falsey> {
    const code = await this.codesRepo.findOne({
      where: { code: authorizationCode },
    });
    if (!code) return false;

    const client = await this.clientsRepo.findOne({
      where: { id: code.clientId },
    });
    if (!client) return false;

    let user: OAuthUser = { id: '', username: '' };
    if (code.userId) {
      const u = await this.usersRepo.findOne({ where: { id: code.userId } });
      if (u) user = { id: u.id, username: u.username };
    }

    return {
      authorizationCode: code.code,
      expiresAt: code.expiresAt,
      redirectUri: code.redirectUri,
      scope: code.scope ? [code.scope] : undefined,
      client: { id: client.clientId, grants: client.grants },
      user,
    };
  }

  async revokeAuthorizationCode(
    code: OAuth2Server.AuthorizationCode,
  ): Promise<boolean> {
    const result = await this.codesRepo.delete({
      code: code.authorizationCode,
    });
    return (result.affected ?? 0) > 0;
  }

  // ───── Refresh Token ──────────────────────────────────────────────────────

  async getRefreshToken(
    refreshToken: string,
  ): Promise<OAuth2Server.RefreshToken | OAuth2Server.Falsey> {
    const token = await this.tokensRepo.findOne({ where: { refreshToken } });
    if (!token) return false;

    const client = await this.clientsRepo.findOne({
      where: { id: token.clientId },
    });
    if (!client) return false;

    let user: OAuthUser = { id: '', username: '' };
    if (token.userId) {
      const u = await this.usersRepo.findOne({ where: { id: token.userId } });
      if (u) user = { id: u.id, username: u.username };
    }

    return {
      refreshToken: token.refreshToken,
      refreshTokenExpiresAt: token.refreshTokenExpiresAt ?? undefined,
      scope: token.scope ? [token.scope] : undefined,
      client: { id: client.clientId, grants: client.grants },
      user,
    };
  }

  async revokeToken(
    token: OAuth2Server.RefreshToken | OAuth2Server.Token,
  ): Promise<boolean> {
    const refreshToken = (token as OAuth2Server.RefreshToken).refreshToken;
    if (!refreshToken) return false;
    const result = await this.tokensRepo.delete({ refreshToken });
    return (result.affected ?? 0) > 0;
  }

  // ───── Password Grant ─────────────────────────────────────────────────────

  async getUser(
    username: string,
    password: string,
  ): Promise<OAuth2Server.User | OAuth2Server.Falsey> {
    const user = await this.usersRepo.findOne({
      where: { username, visible: true },
      select: ['id', 'username', 'password'],
    });
    if (!user) return false;

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return false;

    return { id: user.id, username: user.username };
  }

  // ───── Client Credentials Grant ───────────────────────────────────────────

  getUserFromClient(
    client: OAuth2Server.Client,
  ): Promise<OAuth2Server.User | OAuth2Server.Falsey> {
    return Promise.resolve({
      id: client.id,
      username: client.id,
      isClientOnly: true,
    });
  }

  async validateScope(
    _user: OAuth2Server.User,
    client: OAuth2Server.Client,
    scope?: string[],
  ): Promise<string[] | OAuth2Server.Falsey> {
    if (!scope || scope.length === 0) return [];

    const dbClient = await this.clientsRepo.findOne({
      where: { clientId: client.id },
    });
    if (!dbClient || !dbClient.scopes?.length) return scope;

    const valid = scope.filter((s) => dbClient.scopes.includes(s));
    return valid.length ? valid : false;
  }
}
