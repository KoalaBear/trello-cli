import { readFileSync, writeFileSync, existsSync, mkdirSync, chmodSync, unlinkSync } from 'node:fs';
import { homedir, platform } from 'node:os';
import { join } from 'node:path';
import type { TrelloCredentials } from '../sdk/auth.js';
import { TrelloAuthError } from '../sdk/errors.js';

export interface CliConfig {
  apiKey?: string;
  apiToken?: string;
}

/**
 * Resolve the config directory following XDG conventions on POSIX and
 * AppData on Windows.
 */
export function getConfigDir(): string {
  if (process.env.TRELLO_CLI_CONFIG_DIR) return process.env.TRELLO_CLI_CONFIG_DIR;
  if (platform() === 'win32') {
    const appData = process.env.APPDATA ?? join(homedir(), 'AppData', 'Roaming');
    return join(appData, 'trello-cli');
  }
  const xdg = process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config');
  return join(xdg, 'trello-cli');
}

export function getConfigPath(): string {
  return join(getConfigDir(), 'config.json');
}

export function loadConfig(): CliConfig {
  const path = getConfigPath();
  if (!existsSync(path)) return {};
  try {
    const raw = readFileSync(path, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== 'object' || parsed === null) return {};
    const obj = parsed as Record<string, unknown>;
    const out: CliConfig = {};
    if (typeof obj.apiKey === 'string') out.apiKey = obj.apiKey;
    if (typeof obj.apiToken === 'string') out.apiToken = obj.apiToken;
    return out;
  } catch (err) {
    throw new TrelloAuthError(
      `Failed to read config at ${path}: ${(err as Error).message}`,
    );
  }
}

export function saveConfig(cfg: CliConfig): string {
  const dir = getConfigDir();
  mkdirSync(dir, { recursive: true });
  const path = getConfigPath();
  writeFileSync(path, JSON.stringify(cfg, null, 2) + '\n', { encoding: 'utf8' });
  if (platform() !== 'win32') {
    try {
      chmodSync(path, 0o600);
    } catch {}
  }
  return path;
}

export function deleteConfig(): boolean {
  const path = getConfigPath();
  if (!existsSync(path)) return false;
  unlinkSync(path);
  return true;
}

/**
 * Resolution order (env beats file, key and token resolve independently):
 *   1. TRELLO_API_KEY env var
 *   2. `apiKey` in config file
 *   1. TRELLO_API_TOKEN env var
 *   2. `apiToken` in config file
 *
 * Either or both may be missing — the caller decides what's fatal.
 */
export function resolveCredentials(): {
  credentials: { apiKey: string; apiToken: string };
  source: 'env' | 'config' | 'mixed' | 'none';
  hasKey: boolean;
  hasToken: boolean;
} {
  const envKey = process.env.TRELLO_API_KEY?.trim();
  const envToken = process.env.TRELLO_API_TOKEN?.trim();
  const cfg = loadConfig();

  const apiKey = envKey ?? cfg.apiKey ?? '';
  const apiToken = envToken ?? cfg.apiToken ?? '';

  let source: 'env' | 'config' | 'mixed' | 'none';
  if (!apiKey && !apiToken) source = 'none';
  else if (envKey && envToken) source = 'env';
  else if (cfg.apiKey === apiKey && cfg.apiToken === apiToken && (apiKey || apiToken)) source = 'config';
  else source = 'mixed';

  return {
    credentials: { apiKey, apiToken },
    source,
    hasKey: Boolean(apiKey),
    hasToken: Boolean(apiToken),
  };
}

export function requireCredentials(): TrelloCredentials {
  const r = resolveCredentials();
  if (!r.hasKey && !r.hasToken) {
    throw new TrelloAuthError(
      'No Trello credentials configured. Run `trello login`, or set TRELLO_API_KEY + TRELLO_API_TOKEN env vars.',
    );
  }
  if (!r.hasKey) {
    throw new TrelloAuthError(
      'No Trello API key found. Run `trello login`, set TRELLO_API_KEY, ' +
        'or use `trello config set apiKey <key>`. ' +
        'Get a key at https://trello.com/power-ups/admin.',
    );
  }
  if (!r.hasToken) {
    throw new TrelloAuthError(
      'No Trello API token found. Run `trello login`, set TRELLO_API_TOKEN, ' +
        'or use `trello config set apiToken <token>`.',
    );
  }
  return r.credentials;
}
