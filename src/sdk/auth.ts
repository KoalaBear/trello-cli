/**
 * Credentials required for every Trello API call.
 *
 * Trello requires both an API key (identifying the integration) and a
 * user token (identifying the user) on every request, passed as query
 * params `key` and `token`.
 */
export interface TrelloCredentials {
  apiKey: string;
  apiToken: string;
}

/**
 * Default display name shown on Trello's `/1/authorize` page when the
 * CLI is asking the user to grant a token. The user can override it via
 * `trello login --name <name>`.
 */
export const DEFAULT_INTEGRATION_NAME = 'trello-cli';

/**
 * Build the URL the user visits to authorize their integration and
 * receive a user token. They paste the token back into `trello login`.
 *
 * Requires a Trello API key (no bundled fallback): the user obtains the
 * key once from https://trello.com/power-ups/admin and supplies it via
 * `trello login`, env var, or config file.
 */
export function buildAuthorizeUrl(opts: {
  apiKey: string;
  appName?: string;
  scope?: ReadonlyArray<'read' | 'write' | 'account'>;
  expiration?: '1hour' | '1day' | '30days' | 'never';
}): string {
  if (!opts.apiKey) {
    throw new Error('buildAuthorizeUrl requires an apiKey');
  }
  const params = new URLSearchParams({
    expiration: opts.expiration ?? 'never',
    name: opts.appName ?? DEFAULT_INTEGRATION_NAME,
    scope: (opts.scope ?? ['read', 'write', 'account']).join(','),
    response_type: 'token',
    key: opts.apiKey,
  });
  return `https://trello.com/1/authorize?${params.toString()}`;
}

/**
 * Mask a credential for display: keep first 4 + last 4 chars, hide middle.
 */
export function redact(value: string): string {
  if (!value) return '<empty>';
  if (value.length <= 8) return '*'.repeat(value.length);
  return `${value.slice(0, 4)}…${value.slice(-4)}`;
}
