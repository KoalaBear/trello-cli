import { describe, it, expect, vi } from 'vitest';
import { TrelloClient } from '../../src/sdk/client.js';

function mockOk(captured: { url?: string; init?: RequestInit }): typeof fetch {
  return (async (url: string, init: RequestInit) => {
    captured.url = url;
    captured.init = init;
    return new Response('{"ok":true}', { status: 200, headers: { 'content-type': 'application/json' } });
  }) as unknown as typeof fetch;
}

const creds = { apiKey: 'K', apiToken: 'T' };

describe('Generated SDK method shapes', () => {
  it('boards.getBoardsId substitutes the path id', async () => {
    const captured: { url?: string; init?: RequestInit } = {};
    const client = new TrelloClient({ credentials: creds, fetch: mockOk(captured) });
    await client.boards.getBoardsId('abc123');
    const u = new URL(captured.url!);
    expect(u.pathname).toBe('/1/boards/abc123');
  });

  it('cards.postCards passes body through', async () => {
    const captured: { url?: string; init?: RequestInit } = {};
    const client = new TrelloClient({ credentials: creds, fetch: mockOk(captured) });
    await client.cards.postCards({ name: 'Hi', idList: 'list1' });
    const u = new URL(captured.url!);
    expect(u.pathname).toBe('/1/cards');
    expect(u.searchParams.get('name')).toBe('Hi');
    expect(u.searchParams.get('idList')).toBe('list1');
    expect(u.searchParams.get('key')).toBe('K');
    expect(u.searchParams.get('token')).toBe('T');
  });

  it('cards.deleteCardsId uses DELETE', async () => {
    const captured: { url?: string; init?: RequestInit } = {};
    const client = new TrelloClient({ credentials: creds, fetch: mockOk(captured) });
    await client.cards.deleteCardsId('xyz');
    expect(captured.init?.method).toBe('DELETE');
  });

  it('search.getSearch combines query + auth', async () => {
    const captured: { url?: string; init?: RequestInit } = {};
    const client = new TrelloClient({ credentials: creds, fetch: mockOk(captured) });
    await client.search.getSearch({ query: 'hello', modelTypes: 'cards' });
    const u = new URL(captured.url!);
    expect(u.pathname).toBe('/1/search');
    expect(u.searchParams.get('query')).toBe('hello');
    expect(u.searchParams.get('modelTypes')).toBe('cards');
  });

  it('client.request escape hatch passes through', async () => {
    const captured: { url?: string; init?: RequestInit } = {};
    const client = new TrelloClient({ credentials: creds, fetch: mockOk(captured) });
    await client.request({ method: 'GET', path: '/anywhere', query: { a: 'b' } });
    const u = new URL(captured.url!);
    expect(u.pathname).toBe('/1/anywhere');
    expect(u.searchParams.get('a')).toBe('b');
  });

  it('exposes 18 resource fields on the client', () => {
    const client = new TrelloClient({ credentials: creds, fetch: vi.fn() as any });
    const expected = [
      'actions', 'applications', 'batch', 'boards', 'cards', 'checklists',
      'customFields', 'emoji', 'enterprises', 'labels', 'lists', 'members',
      'notifications', 'organizations', 'plugins', 'search', 'tokens', 'webhooks',
    ];
    for (const field of expected) {
      expect((client as any)[field]).toBeDefined();
    }
  });
});
