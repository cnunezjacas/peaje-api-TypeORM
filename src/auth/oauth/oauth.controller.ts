import {
  Controller,
  Get,
  Post,
  Query,
  Body,
  Req,
  Res,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import type { Request, Response } from 'express';
import OAuth2Server from '@node-oauth/oauth2-server';
import { OAuthModelService } from './oauth-model.service';
import { OAuthService } from './oauth.service';
import { CreateOAuthClientDto } from '../dto/create-oauth-client.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { ConfigService } from '@nestjs/config';

interface JwtUser {
  sub?: string;
  username?: string;
}

@ApiTags('OAuth 2.0')
@Controller('oauth')
export class OAuthController {
  private readonly server: OAuth2Server;

  constructor(
    private readonly model: OAuthModelService,
    private readonly oauthService: OAuthService,
    private readonly configService: ConfigService,
  ) {
    this.server = new OAuth2Server({
      model,
      accessTokenLifetime:
        Number(this.configService.get('OAUTH_ACCESS_TOKEN_EXPIRES_IN')) || 3600,
      refreshTokenLifetime:
        Number(this.configService.get('OAUTH_REFRESH_TOKEN_EXPIRES_IN')) ||
        604800,
      allowBearerTokensInQueryString: false,
    });
  }

  private makeRequest(req: Request): OAuth2Server.Request {
    return new OAuth2Server.Request({
      method: req.method,
      query: req.query as Record<string, string>,
      headers: req.headers as Record<string, string>,
      body: req.body as Record<string, unknown>,
    });
  }

  private makeResponse(res: Response): OAuth2Server.Response {
    return new OAuth2Server.Response(
      res as unknown as ConstructorParameters<typeof OAuth2Server.Response>[0],
    );
  }

  // ─── POST /oauth/token ────────────────────────────────────────────────────
  @Post('token')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Emitir un access token',
    description:
      'Soporta los grant types: `authorization_code`, `client_credentials`, `password` y `refresh_token`.',
  })
  async token(@Req() req: Request, @Res() res: Response): Promise<void> {
    const oauthReq = this.makeRequest(req);
    const oauthRes = this.makeResponse(res);

    try {
      const tokenResult = await this.server.token(oauthReq, oauthRes);
      res.json(tokenResult);
    } catch (err: unknown) {
      const e = err as { code?: number; message?: string };
      res.status(e.code ?? 500).json({ error: e.message ?? 'Server error' });
    }
  }

  // ─── GET /oauth/authorize ─────────────────────────────────────────────────
  @Get('authorize')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Autorizar una aplicación (Authorization Code flow)',
    description:
      'El usuario autenticado aprueba el acceso. Devuelve un authorization code y redirige al redirect_uri del client.',
  })
  @ApiQuery({ name: 'response_type', example: 'code' })
  @ApiQuery({ name: 'client_id', example: 'abc123' })
  @ApiQuery({ name: 'redirect_uri', example: 'http://localhost:4200/callback' })
  @ApiQuery({ name: 'scope', example: 'read write', required: false })
  @ApiQuery({ name: 'state', example: 'xyzStateToken', required: false })
  async authorize(
    @Req() req: Request & { user?: JwtUser },
    @Res() res: Response,
  ): Promise<void> {
    const oauthReq = this.makeRequest(req);
    const oauthRes = this.makeResponse(res);

    const jwtUser = req.user;
    const oauthUser = jwtUser
      ? { id: jwtUser.sub ?? '', username: jwtUser.username ?? '' }
      : undefined;

    try {
      const code = await this.server.authorize(oauthReq, oauthRes, {
        authenticateHandler: {
          handle: (_req: unknown, _res: unknown) => Promise.resolve(oauthUser),
        },
        authorizationCodeLifetime: 300, // 5 minutes
      });

      const baseRedirect = req.query['redirect_uri'] as string;
      const redirectUri = new URL(baseRedirect);
      redirectUri.searchParams.set('code', code.authorizationCode);
      const state = req.query['state'];
      if (state) {
        redirectUri.searchParams.set('state', state as string);
      }

      res.redirect(redirectUri.toString());
    } catch (err: unknown) {
      const e = err as { code?: number; message?: string };
      res.status(e.code ?? 500).json({ error: e.message ?? 'Server error' });
    }
  }

  // ─── POST /oauth/revoke ───────────────────────────────────────────────────
  @Post('revoke')
  @HttpCode(200)
  @ApiOperation({ summary: 'Revocar un refresh token OAuth' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: { token: { type: 'string', example: 'your-refresh-token' } },
      required: ['token'],
    },
  })
  async revoke(@Req() req: Request, @Res() res: Response): Promise<void> {
    const body = req.body as { token?: string };
    if (!body.token) {
      res.status(400).json({ error: 'token is required' });
      return;
    }
    const revoked = await this.model.revokeToken({
      refreshToken: body.token,
    } as OAuth2Server.RefreshToken);
    res.json({ revoked });
  }

  // ─── GET /oauth/introspect ────────────────────────────────────────────────
  @Get('introspect')
  @ApiOperation({ summary: 'Verificar la validez de un access token' })
  @ApiQuery({ name: 'token', example: 'your-access-token' })
  async introspect(
    @Query('token') token: string,
    @Res() res: Response,
  ): Promise<void> {
    const tokenData = await this.model.getAccessToken(token);
    if (!tokenData) {
      res.json({ active: false });
      return;
    }

    const now = new Date();
    const active =
      tokenData.accessTokenExpiresAt instanceof Date
        ? tokenData.accessTokenExpiresAt > now
        : false;

    res.json({
      active,
      client_id: (tokenData.client as { id?: string }).id,
      username: (tokenData.user as { username?: string }).username,
      scope: tokenData.scope,
      exp:
        tokenData.accessTokenExpiresAt instanceof Date
          ? Math.floor(tokenData.accessTokenExpiresAt.getTime() / 1000)
          : undefined,
    });
  }

  // ─── POST /oauth/clients ──────────────────────────────────────────────────
  @Post('clients')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Registrar un nuevo OAuth client (requiere JWT del sistema)',
  })
  async createClient(@Body() dto: CreateOAuthClientDto) {
    return this.oauthService.createClient(dto);
  }

  // ─── GET /oauth/clients ───────────────────────────────────────────────────
  @Get('clients')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar OAuth clients registrados' })
  async listClients() {
    return this.oauthService.listClients();
  }
}
