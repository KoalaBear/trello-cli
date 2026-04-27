import { Command } from 'commander';
import { loadConfig, saveConfig, getConfigPath, deleteConfig, type CliConfig } from '../config.js';
import { redact } from '../../sdk/auth.js';
import { error, info, success } from '../output.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

const ALLOWED_KEYS: ReadonlyArray<keyof CliConfig> = ['apiKey', 'apiToken'];

export function registerConfigCommand(program: Command): void {
  const cfg = program.command('config').description('Manage local CLI configuration.');

  cfg
    .command('show')
    .description('Print the resolved configuration (sensitive values redacted).')
    .option('--reveal', 'Show full secret values instead of redacting')
    .action((opts: { reveal?: boolean }) => {
      const c = loadConfig();
      const out: Record<string, string | undefined> = {
        configPath: getConfigPath(),
        apiKey: c.apiKey ? (opts.reveal ? c.apiKey : redact(c.apiKey)) : undefined,
        apiToken: c.apiToken ? (opts.reveal ? c.apiToken : redact(c.apiToken)) : undefined,
      };
      const g = getGlobals();
      render(out, { format: g.format === 'table' ? 'json' : g.format, fields: g.fields, pretty: g.pretty });
    });

  cfg
    .command('path')
    .description('Print the absolute path to the config file.')
    .action(() => {
      process.stdout.write(getConfigPath() + '\n');
    });

  cfg
    .command('get <key>')
    .description('Read one config value (apiKey | apiToken).')
    .action((key: string) => {
      if (!ALLOWED_KEYS.includes(key as keyof CliConfig)) {
        error(`Unknown config key '${key}'. Allowed: ${ALLOWED_KEYS.join(', ')}`);
        process.exit(1);
      }
      const c = loadConfig();
      const value = c[key as keyof CliConfig];
      if (value === undefined) process.exit(1);
      process.stdout.write(value + '\n');
    });

  cfg
    .command('set <key> <value>')
    .description('Set one config value.')
    .action((key: string, value: string) => {
      if (!ALLOWED_KEYS.includes(key as keyof CliConfig)) {
        error(`Unknown config key '${key}'. Allowed: ${ALLOWED_KEYS.join(', ')}`);
        process.exit(1);
      }
      const c = loadConfig();
      c[key as keyof CliConfig] = value;
      const path = saveConfig(c);
      success(`Updated ${key} in ${path}.`);
    });

  cfg
    .command('unset <key>')
    .description('Delete one config value.')
    .action((key: string) => {
      if (!ALLOWED_KEYS.includes(key as keyof CliConfig)) {
        error(`Unknown config key '${key}'. Allowed: ${ALLOWED_KEYS.join(', ')}`);
        process.exit(1);
      }
      const c = loadConfig();
      delete c[key as keyof CliConfig];
      const path = saveConfig(c);
      info(`Removed ${key} from ${path}.`);
    });

  cfg
    .command('clear')
    .description('Delete the entire config file.')
    .action(() => {
      const path = getConfigPath();
      const removed = deleteConfig();
      if (removed) success(`Cleared config at ${path}.`);
      else info(`No config file at ${path} to clear.`);
    });
}
