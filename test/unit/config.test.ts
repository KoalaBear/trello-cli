import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync, existsSync, readFileSync, statSync } from 'node:fs';
import { tmpdir, platform } from 'node:os';
import { join } from 'node:path';
import {
  loadConfig,
  saveConfig,
  deleteConfig,
  getConfigPath,
  getConfigDir,
  resolveCredentials,
  requireCredentials,
} from '../../src/cli/config.js';
import { TrelloAuthError } from '../../src/sdk/errors.js';

let tmp: string;
let prevConfig: string | undefined;
let prevKey: string | undefined;
let prevToken: string | undefined;

beforeEach(() => {
  tmp = mkdtempSync(join(tmpdir(), 'trello-cli-test-'));
  prevConfig = process.env.TRELLO_CLI_CONFIG_DIR;
  prevKey = process.env.TRELLO_API_KEY;
  prevToken = process.env.TRELLO_API_TOKEN;
  process.env.TRELLO_CLI_CONFIG_DIR = tmp;
  delete process.env.TRELLO_API_KEY;
  delete process.env.TRELLO_API_TOKEN;
});

afterEach(() => {
  rmSync(tmp, { recursive: true, force: true });
  if (prevConfig !== undefined) process.env.TRELLO_CLI_CONFIG_DIR = prevConfig;
  else delete process.env.TRELLO_CLI_CONFIG_DIR;
  if (prevKey !== undefined) process.env.TRELLO_API_KEY = prevKey;
  if (prevToken !== undefined) process.env.TRELLO_API_TOKEN = prevToken;
});

describe('config file IO', () => {
  it('round-trips a config', () => {
    expect(loadConfig()).toEqual({});
    saveConfig({ apiKey: 'K', apiToken: 'T' });
    expect(loadConfig()).toEqual({ apiKey: 'K', apiToken: 'T' });
  });

  it('chmod 600 on POSIX', () => {
    if (platform() === 'win32') return;
    saveConfig({ apiKey: 'K', apiToken: 'T' });
    const mode = statSync(getConfigPath()).mode & 0o777;
    expect(mode).toBe(0o600);
  });

  it('deletes config', () => {
    saveConfig({ apiKey: 'K' });
    expect(existsSync(getConfigPath())).toBe(true);
    expect(deleteConfig()).toBe(true);
    expect(existsSync(getConfigPath())).toBe(false);
    expect(deleteConfig()).toBe(false);
  });

  it('getConfigDir uses TRELLO_CLI_CONFIG_DIR override', () => {
    expect(getConfigDir()).toBe(tmp);
  });
});

describe('resolveCredentials', () => {
  it('returns empty credentials when nothing is set (no bundled fallback)', () => {
    const r = resolveCredentials();
    expect(r.credentials.apiKey).toBe('');
    expect(r.credentials.apiToken).toBe('');
    expect(r.hasKey).toBe(false);
    expect(r.hasToken).toBe(false);
    expect(r.source).toBe('none');
  });

  it('reads from config file', () => {
    saveConfig({ apiKey: 'K1', apiToken: 'T1' });
    const r = resolveCredentials();
    expect(r.credentials.apiKey).toBe('K1');
    expect(r.credentials.apiToken).toBe('T1');
    expect(r.source).toBe('config');
    expect(r.hasKey).toBe(true);
    expect(r.hasToken).toBe(true);
  });

  it('env vars beat config file', () => {
    saveConfig({ apiKey: 'FROM_FILE', apiToken: 'FROM_FILE' });
    process.env.TRELLO_API_KEY = 'FROM_ENV';
    process.env.TRELLO_API_TOKEN = 'FROM_ENV';
    const r = resolveCredentials();
    expect(r.credentials.apiKey).toBe('FROM_ENV');
    expect(r.credentials.apiToken).toBe('FROM_ENV');
    expect(r.source).toBe('env');
  });

  it('mixes env key with config token when only one source has each', () => {
    saveConfig({ apiToken: 'FROM_FILE' });
    process.env.TRELLO_API_KEY = 'FROM_ENV';
    const r = resolveCredentials();
    expect(r.credentials).toEqual({ apiKey: 'FROM_ENV', apiToken: 'FROM_FILE' });
    expect(r.source).toBe('mixed');
  });
});

describe('requireCredentials', () => {
  it('throws TrelloAuthError when nothing configured', () => {
    expect(() => requireCredentials()).toThrow(TrelloAuthError);
    expect(() => requireCredentials()).toThrow(/Run `trello login`/);
  });

  it('throws specific error when token is missing', () => {
    saveConfig({ apiKey: 'K' });
    expect(() => requireCredentials()).toThrow(/No Trello API token/);
  });

  it('throws specific error when key is missing', () => {
    saveConfig({ apiToken: 'T' });
    expect(() => requireCredentials()).toThrow(/No Trello API key/);
  });

  it('returns when env vars are set', () => {
    process.env.TRELLO_API_KEY = 'K';
    process.env.TRELLO_API_TOKEN = 'T';
    expect(requireCredentials()).toEqual({ apiKey: 'K', apiToken: 'T' });
  });
});

describe('saveConfig', () => {
  it('creates JSON content readable by another process', () => {
    saveConfig({ apiKey: 'K', apiToken: 'T' });
    const raw = readFileSync(getConfigPath(), 'utf8');
    const parsed = JSON.parse(raw) as { apiKey?: string; apiToken?: string };
    expect(parsed).toEqual({ apiKey: 'K', apiToken: 'T' });
  });
});
