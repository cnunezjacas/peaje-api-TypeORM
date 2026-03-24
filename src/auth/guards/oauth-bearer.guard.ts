import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guard that requires a valid OAuth 2.0 access token in the
 * Authorization: Bearer <token> header.
 *
 * Use this to protect endpoints that should be accessible to OAuth clients.
 *
 * The authenticated payload is available as `req.user` (type: OAuthBearerUser).
 *
 * @example
 * \@UseGuards(OAuthBearerGuard)
 * \@Get('resource')
 * getResource(\@Request() req: RequestWithOAuthUser) { ... }
 */
@Injectable()
export class OAuthBearerGuard extends AuthGuard('oauth-bearer') {}
