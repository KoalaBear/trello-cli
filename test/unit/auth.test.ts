import { describe, it, expect } from 'vitest';
import { buildAuthorizeUrl, redact, DEFAULT_INTEGRATION_NAME } from '../../src/sdk/auth.js';

describe('buildAuthorizeUrl', () => {
  it('uses sensible defaults except for the required key', () => {
    const url = buildAuthorizeUrl({ apiKey: 'KEY' });
    const u = new URL(url);
    expect(u.origin + u.pathname).toBe('https://trello.com/1/authorize');
    expect(u.searchParams.get('key')).toBe('KEY');
    expect(u.searchParams.get('expiration')).toBe('never');
    expect(u.searchParams.get('response_type')).toBe('token');
    expect(u.searchParams.get('scope')).toBe('read,write,account');
    expect(u.searchParams.get('name')).toBe(DEFAULT_INTEGRATION_NAME);
  });

  it('honors override options', () => {
    const url = buildAuthorizeUrl({ apiKey: 'OTHER', appName: 'other-app', scope: ['read'] });
    const u = new URL(url);
    expect(u.searchParams.get('key')).toBe('OTHER');
    expect(u.searchParams.get('name')).toBe('other-app');
    expect(u.searchParams.get('scope')).toBe('read');
  });

  it('throws if no apiKey is provided', () => {
    expect(() => buildAuthorizeUrl({ apiKey: '' })).toThrow(/apiKey/);
  });
});

describe('redact', () => {
  it('keeps first 4 + last 4 chars and hides the middle', () => {
    expect(redact('abcdefghij1234567890')).toBe('abcd…7890');
  });

  it('masks short values entirely', () => {
    expect(redact('short')).toBe('*****');
  });

  it('handles empty', () => {
    expect(redact('')).toBe('<empty>');
  });
});
