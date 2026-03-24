import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { OAUTH_SCOPES_KEY } from '../decorators/scopes.decorator';
import type { OAuthBearerUser } from '../strategies/oauth-bearer.strategy';

interface RequestWithOAuthUser {
  user?: OAuthBearerUser;
}

/**
 * Guard that validates whether the OAuth token's scopes satisfy
 * the required scopes declared with @Scopes().
 *
 * Must be used AFTER OAuthBearerGuard (which populates req.user).
 *
 * @example
 * \@UseGuards(OAuthBearerGuard, OAuthScopesGuard)
 * \@Scopes('read')
 * \@Get('data')
 * getData() { ... }
 */
@Injectable()
export class OAuthScopesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredScopes = this.reflector.getAllAndOverride<string[]>(
      OAUTH_SCOPES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no scopes declared, allow any valid token through
    if (!requiredScopes || requiredScopes.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithOAuthUser>();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('No OAuth token found on request');
    }

    const tokenScopes = user.scope ?? [];
    const hasAll = requiredScopes.every((s) => tokenScopes.includes(s));

    if (!hasAll) {
      throw new ForbiddenException(
        `Insufficient scope. Required: [${requiredScopes.join(', ')}]. ` +
          `Token has: [${tokenScopes.join(', ')}]`,
      );
    }

    return true;
  }
}
