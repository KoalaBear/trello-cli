import { TrelloClient } from '../sdk/client.js';
import { requireCredentials, resolveCredentials } from './config.js';
import { getGlobals } from './globals.js';

/**
 * Build a TrelloClient ready to call protected endpoints. Throws
 * TrelloAuthError if no token is available.
 */
export function getClient(): TrelloClient {
  return new TrelloClient({
    credentials: requireCredentials(),
    debug: getGlobals().debug,
  });
}

/**
 * Build a client even without a token (useful for `login`'s validation
 * call where the token is *being* provided).
 */
export function getClientWithCredentials(creds: { apiKey: string; apiToken: string }): TrelloClient {
  return new TrelloClient({
    credentials: creds,
    debug: getGlobals().debug,
  });
}

export { resolveCredentials };
