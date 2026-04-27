import { TrelloApiError, TrelloNetworkError } from './errors.js';
import type { TrelloCredentials } from './auth.js';
import { redact } from './auth.js';

export const DEFAULT_BASE_URL = 'https://api.trello.com/1';

export type QueryValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ReadonlyArray<string | number | boolean>;

export type QueryParams = Record<string, QueryValue>;

export interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  /** Path relative to baseUrl, e.g. `/boards/{id}` with placeholders pre-substituted. */
  path: string;
  /** Query parameters. `undefined`/`null` values are dropped. */
  query?: QueryParams;
  /** Request body. Plain JSON object → serialized; FormData/string → passed through. */
  body?: unknown;
  /** Additional headers (auth headers are added by HttpClient). */
  headers?: Record<string, string>;
}

export interface HttpClientOptions {
  credentials: TrelloCredentials;
  baseUrl?: string;
  /** Max retry attempts on 429 / 5xx (default 3). */
  maxRetries?: number;
  /** Base delay (ms) for exponential backoff (default 500). */
  retryBaseDelay?: number;
  /** Per-request timeout in ms (default 30_000). */
  timeoutMs?: number;
  /** When true, prints redacted req/resp diagnostics to stderr. */
  debug?: boolean;
  /** Custom fetch implementation (defaults to globalThis.fetch). */
  fetch?: typeof fetch;
  /** User-Agent string. */
  userAgent?: string;
}

const STATUS_CODES_TO_RETRY = new Set([408, 425, 429, 500, 502, 503, 504]);

export class HttpClient {
  private readonly credentials: TrelloCredentials;
  private readonly baseUrl: string;
  private readonly maxRetries: number;
  private readonly retryBaseDelay: number;
  private readonly timeoutMs: number;
  private readonly debug: boolean;
  private readonly fetchImpl: typeof fetch;
  private readonly userAgent: string;

  constructor(opts: HttpClientOptions) {
    this.credentials = opts.credentials;
    this.baseUrl = (opts.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
    this.maxRetries = opts.maxRetries ?? 3;
    this.retryBaseDelay = opts.retryBaseDelay ?? 500;
    this.timeoutMs = opts.timeoutMs ?? 30_000;
    this.debug = opts.debug ?? false;
    this.fetchImpl = opts.fetch ?? globalThis.fetch;
    this.userAgent = opts.userAgent ?? 'trello-rest-cli';
    if (!this.fetchImpl) {
      throw new Error('No global fetch found and none provided. Use Node 20+ or pass options.fetch.');
    }
  }

  /**
   * Build the final URL with auth + query params merged in.
   */
  buildUrl(path: string, query?: QueryParams): string {
    const url = new URL(this.baseUrl + (path.startsWith('/') ? path : `/${path}`));
    // Auth as query params (Trello's standard auth mode).
    url.searchParams.set('key', this.credentials.apiKey);
    url.searchParams.set('token', this.credentials.apiToken);
    if (query) {
      for (const [k, v] of Object.entries(query)) {
        if (v === undefined || v === null) continue;
        if (Array.isArray(v)) {
          // Trello accepts comma-joined for most array params.
          url.searchParams.set(k, v.join(','));
        } else {
          url.searchParams.set(k, String(v));
        }
      }
    }
    return url.toString();
  }

  /**
   * Substitute `{paramName}` placeholders in a path with actual values.
   * Throws if any placeholder remains unsubstituted.
   */
  static substitutePath(template: string, params: Record<string, string | number>): string {
    let out = template;
    for (const [k, v] of Object.entries(params)) {
      const enc = encodeURIComponent(String(v));
      out = out.replace(new RegExp(`\\{${k}\\}`, 'g'), enc);
    }
    const remaining = out.match(/\{[^}]+\}/);
    if (remaining) {
      throw new Error(`Unsubstituted path parameter: ${remaining[0]} in ${template}`);
    }
    return out;
  }

  /**
   * Perform a request with retry and JSON parsing.
   */
  async request<T = unknown>(opts: RequestOptions): Promise<T> {
    const url = this.buildUrl(opts.path, opts.query);
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': this.userAgent,
      ...(opts.headers ?? {}),
    };

    let body: string | URLSearchParams | FormData | undefined;
    if (opts.body !== undefined && opts.body !== null) {
      if (typeof opts.body === 'string' || opts.body instanceof URLSearchParams) {
        body = opts.body;
      } else if (
        typeof FormData !== 'undefined' &&
        opts.body instanceof FormData
      ) {
        body = opts.body;
        // fetch sets multipart Content-Type with boundary itself; do not override.
      } else {
        body = JSON.stringify(opts.body);
        headers['Content-Type'] ??= 'application/json';
      }
    }

    let attempt = 0;
    let lastErr: unknown;
    while (attempt <= this.maxRetries) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      const startedAt = Date.now();
      try {
        this.logRequest(attempt, opts, url);
        const res = await this.fetchImpl(url, {
          method: opts.method,
          headers,
          body,
          signal: controller.signal,
        });
        const text = await res.text();
        const elapsed = Date.now() - startedAt;
        this.logResponse(attempt, res, text, elapsed);

        if (res.ok) {
          if (!text) return undefined as T;
          const ct = res.headers.get('content-type') ?? '';
          if (ct.includes('application/json')) {
            try {
              return JSON.parse(text) as T;
            } catch (err) {
              throw new TrelloApiError({
                status: res.status,
                statusText: res.statusText,
                method: opts.method,
                path: opts.path,
                body: `Malformed JSON in response: ${(err as Error).message}`,
                headers: headersToObject(res.headers),
              });
            }
          }
          return text as unknown as T;
        }

        const apiErr = new TrelloApiError({
          status: res.status,
          statusText: res.statusText,
          method: opts.method,
          path: opts.path,
          body: text,
          headers: headersToObject(res.headers),
        });
        if (this.shouldRetry(res.status, attempt)) {
          const delay = this.retryDelay(attempt, res.headers.get('retry-after'));
          attempt++;
          await sleep(delay);
          continue;
        }
        throw apiErr;
      } catch (err) {
        clearTimeout(timer);
        if (err instanceof TrelloApiError) throw err;
        // Network / abort / DNS error.
        lastErr = err;
        if (attempt < this.maxRetries) {
          const delay = this.retryDelay(attempt, null);
          attempt++;
          await sleep(delay);
          continue;
        }
        throw new TrelloNetworkError(
          `Network error on ${opts.method} ${opts.path}: ${(err as Error).message}`,
          err,
        );
      } finally {
        clearTimeout(timer);
      }
    }
    throw new TrelloNetworkError(
      `Exhausted retries for ${opts.method} ${opts.path}`,
      lastErr,
    );
  }

  private shouldRetry(status: number, attempt: number): boolean {
    return attempt < this.maxRetries && STATUS_CODES_TO_RETRY.has(status);
  }

  private retryDelay(attempt: number, retryAfter: string | null): number {
    if (retryAfter) {
      const n = Number(retryAfter);
      if (Number.isFinite(n)) return Math.max(0, n * 1000);
      const date = Date.parse(retryAfter);
      if (!Number.isNaN(date)) return Math.max(0, date - Date.now());
    }
    // Exponential backoff with jitter.
    const base = this.retryBaseDelay * Math.pow(2, attempt);
    const jitter = Math.random() * this.retryBaseDelay;
    return Math.min(15_000, base + jitter);
  }

  private logRequest(attempt: number, opts: RequestOptions, url: string): void {
    if (!this.debug) return;
    const redacted = url
      .replace(/key=[^&]+/, `key=${redact(this.credentials.apiKey)}`)
      .replace(/token=[^&]+/, `token=${redact(this.credentials.apiToken)}`);
    process.stderr.write(
      `[trello-cli] → ${opts.method} ${redacted}` +
        (attempt > 0 ? ` (retry ${attempt})` : '') +
        '\n',
    );
    if (opts.body !== undefined && opts.body !== null) {
      const preview =
        typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body);
      process.stderr.write(`[trello-cli]   body: ${truncate(preview, 500)}\n`);
    }
  }

  private logResponse(attempt: number, res: Response, text: string, elapsed: number): void {
    if (!this.debug) return;
    process.stderr.write(
      `[trello-cli] ← ${res.status} ${res.statusText} (${elapsed}ms)` +
        (attempt > 0 ? ` after ${attempt} retries` : '') +
        '\n',
    );
    if (text) {
      process.stderr.write(`[trello-cli]   body: ${truncate(text, 500)}\n`);
    }
  }
}

function headersToObject(h: Headers): Record<string, string> {
  const obj: Record<string, string> = {};
  h.forEach((v, k) => {
    obj[k] = v;
  });
  return obj;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function truncate(s: string, max: number): string {
  if (s.length <= max) return s;
  return s.slice(0, max) + `… [+${s.length - max} more chars]`;
}
