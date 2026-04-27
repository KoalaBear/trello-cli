/**
 * Base error for all SDK failures.
 */
export class TrelloError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TrelloError';
  }
}

/**
 * Thrown when the Trello API responds with a non-2xx status.
 */
export class TrelloApiError extends TrelloError {
  readonly status: number;
  readonly statusText: string;
  readonly method: string;
  readonly path: string;
  readonly body: string;
  readonly headers: Record<string, string>;

  constructor(args: {
    status: number;
    statusText: string;
    method: string;
    path: string;
    body: string;
    headers: Record<string, string>;
  }) {
    const message = `Trello API ${args.status} ${args.statusText} on ${args.method} ${args.path}: ${args.body || '<empty body>'}`;
    super(message);
    this.name = 'TrelloApiError';
    this.status = args.status;
    this.statusText = args.statusText;
    this.method = args.method;
    this.path = args.path;
    this.body = args.body;
    this.headers = args.headers;
  }

  get isAuthError(): boolean {
    return this.status === 401 || this.status === 403;
  }

  get isRateLimit(): boolean {
    return this.status === 429;
  }

  get isServerError(): boolean {
    return this.status >= 500;
  }
}

/**
 * Thrown when credentials are missing or unparseable.
 */
export class TrelloAuthError extends TrelloError {
  constructor(message: string) {
    super(message);
    this.name = 'TrelloAuthError';
  }
}

/**
 * Thrown when the network call itself fails (DNS, connection refused, etc.).
 */
export class TrelloNetworkError extends TrelloError {
  readonly cause?: unknown;
  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'TrelloNetworkError';
    this.cause = cause;
  }
}
