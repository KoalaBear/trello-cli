import { describe, it, expect } from 'vitest';
import {
  TrelloApiError,
  TrelloAuthError,
  TrelloError,
  TrelloNetworkError,
} from '../../src/sdk/errors.js';

describe('TrelloApiError', () => {
  const err = new TrelloApiError({
    status: 429,
    statusText: 'Too Many Requests',
    method: 'GET',
    path: '/cards/x',
    body: 'rate limited',
    headers: { 'retry-after': '5' },
  });

  it('exposes status and helpers', () => {
    expect(err.status).toBe(429);
    expect(err.method).toBe('GET');
    expect(err.path).toBe('/cards/x');
    expect(err.isRateLimit).toBe(true);
    expect(err.isAuthError).toBe(false);
    expect(err.isServerError).toBe(false);
  });

  it('has descriptive message', () => {
    expect(err.message).toContain('429');
    expect(err.message).toContain('GET');
    expect(err.message).toContain('/cards/x');
    expect(err.message).toContain('rate limited');
  });

  it('flags 401/403 as auth errors', () => {
    const e1 = new TrelloApiError({
      status: 401,
      statusText: 'Unauthorized',
      method: 'GET',
      path: '/x',
      body: '',
      headers: {},
    });
    const e2 = new TrelloApiError({
      status: 403,
      statusText: 'Forbidden',
      method: 'GET',
      path: '/x',
      body: '',
      headers: {},
    });
    expect(e1.isAuthError).toBe(true);
    expect(e2.isAuthError).toBe(true);
  });

  it('flags 5xx as server errors', () => {
    const e = new TrelloApiError({
      status: 503,
      statusText: 'Service Unavailable',
      method: 'GET',
      path: '/x',
      body: '',
      headers: {},
    });
    expect(e.isServerError).toBe(true);
  });
});

describe('error class hierarchy', () => {
  it('all errors extend TrelloError', () => {
    expect(new TrelloAuthError('x')).toBeInstanceOf(TrelloError);
    expect(new TrelloNetworkError('x')).toBeInstanceOf(TrelloError);
    expect(
      new TrelloApiError({
        status: 500,
        statusText: '',
        method: 'GET',
        path: '/x',
        body: '',
        headers: {},
      }),
    ).toBeInstanceOf(TrelloError);
  });
});
