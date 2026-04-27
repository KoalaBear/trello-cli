import { HttpClient, type HttpClientOptions, type RequestOptions } from './http.js';
import { TrelloResources } from './generated/_client.js';
import type { TrelloCredentials } from './auth.js';

export interface TrelloClientOptions {
  credentials: TrelloCredentials;
  baseUrl?: string;
  maxRetries?: number;
  retryBaseDelay?: number;
  timeoutMs?: number;
  debug?: boolean;
  fetch?: HttpClientOptions['fetch'];
  userAgent?: string;
}

/**
 * High-level Trello client. Composes the auto-generated resource classes
 * (`client.boards`, `client.cards`, …) and exposes the underlying
 * {@link HttpClient} for use with arbitrary endpoints not covered by the
 * generated surface.
 */
export class TrelloClient extends TrelloResources {
  readonly http: HttpClient;

  constructor(options: TrelloClientOptions) {
    const http = new HttpClient(options);
    super(http);
    this.http = http;
  }

  /**
   * Issue a raw HTTP request. The auth key+token are always injected.
   * Use this for endpoints not covered by typed resource methods, or when
   * the typed signature is too restrictive.
   */
  request<T = unknown>(opts: RequestOptions): Promise<T> {
    return this.http.request<T>(opts);
  }
}
