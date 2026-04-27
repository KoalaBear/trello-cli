import { describe, it, expect, vi } from 'vitest';
import { HttpClient } from '../../src/sdk/http.js';
import { TrelloApiError, TrelloNetworkError } from '../../src/sdk/errors.js';

const creds = { apiKey: 'KEY', apiToken: 'TOKEN' };

function mockFetch(impls: Array<() => Promise<Response> | Response>): typeof fetch {
  const fn = vi.fn();
  for (const impl of impls) fn.mockImplementationOnce(impl);
  return fn as unknown as typeof fetch;
}

function jsonResponse(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(typeof body === 'string' ? body : JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });
}

describe('HttpClient.buildUrl', () => {
  it('appends auth + query as URL params', () => {
    const http = new HttpClient({ credentials: creds, fetch: vi.fn() as any });
    const url = http.buildUrl('/cards/123', { fields: 'name,url', limit: 10 });
    expect(url).toMatch(/^https:\/\/api\.trello\.com\/1\/cards\/123\?/);
    const u = new URL(url);
    expect(u.searchParams.get('key')).toBe('KEY');
    expect(u.searchParams.get('token')).toBe('TOKEN');
    expect(u.searchParams.get('fields')).toBe('name,url');
    expect(u.searchParams.get('limit')).toBe('10');
  });

  it('drops null/undefined values and joins arrays', () => {
    const http = new HttpClient({ credentials: creds, fetch: vi.fn() as any });
    const url = http.buildUrl('/cards', { a: null, b: undefined, c: ['x', 'y'] });
    const u = new URL(url);
    expect(u.searchParams.has('a')).toBe(false);
    expect(u.searchParams.has('b')).toBe(false);
    expect(u.searchParams.get('c')).toBe('x,y');
  });
});

describe('HttpClient.substitutePath', () => {
  it('substitutes placeholders and URL-encodes', () => {
    expect(HttpClient.substitutePath('/cards/{id}', { id: 'abc' })).toBe('/cards/abc');
    expect(HttpClient.substitutePath('/cards/{id}/list', { id: 'a b' })).toBe('/cards/a%20b/list');
  });

  it('throws on unsubstituted placeholder', () => {
    expect(() => HttpClient.substitutePath('/cards/{id}', {} as any)).toThrow(/Unsubstituted/);
  });
});

describe('HttpClient.request', () => {
  it('parses JSON success body', async () => {
    const fetchMock = mockFetch([() => jsonResponse(200, { id: 'abc', name: 'Hi' })]);
    const http = new HttpClient({ credentials: creds, fetch: fetchMock });
    const result = await http.request<{ id: string; name: string }>({ method: 'GET', path: '/cards/abc' });
    expect(result).toEqual({ id: 'abc', name: 'Hi' });
  });

  it('throws TrelloApiError on non-2xx', async () => {
    const fetchMock = mockFetch([() => new Response('not found', { status: 404 })]);
    const http = new HttpClient({ credentials: creds, fetch: fetchMock, maxRetries: 0 });
    await expect(http.request({ method: 'GET', path: '/cards/abc' })).rejects.toMatchObject({
      name: 'TrelloApiError',
      status: 404,
    });
  });

  it('retries on 429 and respects Retry-After', async () => {
    let calls = 0;
    const fetchMock = mockFetch([
      () => {
        calls++;
        return new Response('rate limited', { status: 429, headers: { 'retry-after': '0' } });
      },
      () => {
        calls++;
        return jsonResponse(200, { ok: true });
      },
    ]);
    const http = new HttpClient({ credentials: creds, fetch: fetchMock, retryBaseDelay: 1 });
    const result = await http.request({ method: 'GET', path: '/cards/abc' });
    expect(result).toEqual({ ok: true });
    expect(calls).toBe(2);
  });

  it('retries on 503 with exponential backoff', async () => {
    const fetchMock = mockFetch([
      () => new Response('upstream down', { status: 503 }),
      () => new Response('upstream down', { status: 503 }),
      () => jsonResponse(200, { recovered: true }),
    ]);
    const http = new HttpClient({ credentials: creds, fetch: fetchMock, retryBaseDelay: 1 });
    const result = await http.request({ method: 'GET', path: '/cards/abc' });
    expect(result).toEqual({ recovered: true });
  });

  it('does not retry on 4xx (except 408/425/429)', async () => {
    const fetchMock = mockFetch([() => new Response('bad', { status: 400 })]);
    const http = new HttpClient({ credentials: creds, fetch: fetchMock, retryBaseDelay: 1 });
    await expect(http.request({ method: 'GET', path: '/cards/abc' })).rejects.toThrow(TrelloApiError);
  });

  it('serializes JSON body and sets content-type', async () => {
    const captured: { url?: string; init?: RequestInit } = {};
    const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
      captured.url = url;
      captured.init = init;
      return jsonResponse(200, { ok: true });
    }) as unknown as typeof fetch;
    const http = new HttpClient({ credentials: creds, fetch: fetchMock });
    await http.request({
      method: 'POST',
      path: '/cards',
      body: { name: 'hello' },
    });
    expect(captured.init?.method).toBe('POST');
    expect(captured.init?.body).toBe('{"name":"hello"}');
    expect((captured.init?.headers as Record<string, string>)['Content-Type']).toBe('application/json');
  });

  it('wraps network errors in TrelloNetworkError after retries', async () => {
    const fetchMock = vi.fn(async () => {
      throw new Error('ECONNREFUSED');
    }) as unknown as typeof fetch;
    const http = new HttpClient({ credentials: creds, fetch: fetchMock, retryBaseDelay: 1 });
    await expect(http.request({ method: 'GET', path: '/x' })).rejects.toBeInstanceOf(TrelloNetworkError);
  });
});
