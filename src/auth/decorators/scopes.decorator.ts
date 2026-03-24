import { SetMetadata } from '@nestjs/common';

export const OAUTH_SCOPES_KEY = 'oauth_required_scopes';

/**
 * Decorator to declare which OAuth scopes are required to access an endpoint.
 * Must be used together with OAuthBearerGuard and OAuthScopesGuard.
 *
 * @example
 * \@UseGuards(OAuthBearerGuard, OAuthScopesGuard)
 * \@Scopes('read', 'write')
 * \@Get('resource')
 * getResource() { ... }
 */
export const Scopes = (...scopes: string[]) =>
  SetMetadata(OAUTH_SCOPES_KEY, scopes);
