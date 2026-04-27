import { Command } from 'commander';
import { buildAuthorizeUrl, DEFAULT_INTEGRATION_NAME } from '../../sdk/auth.js';
import { TrelloApiError } from '../../sdk/errors.js';
import { saveConfig, loadConfig } from '../config.js';
import { prompt } from '../prompt.js';
import { getClientWithCredentials } from '../client-factory.js';
import { info, success, error, warn, colorize } from '../output.js';

const POWER_UPS_ADMIN_URL = 'https://trello.com/power-ups/admin';

export function registerLoginCommand(program: Command): void {
  const cmd = program
    .command('login')
    .description('Authenticate with Trello and save the API key + token to disk.')
    .option('--key <key>', 'Provide the Trello API key non-interactively')
    .option('--token <token>', 'Provide the user token non-interactively (skips the browser prompt)')
    .option('--name <name>', 'Display name shown on the Trello authorize page', DEFAULT_INTEGRATION_NAME)
    .action(
      async (opts: { key?: string; token?: string; name: string }) => {
        const existing = loadConfig();
        let apiKey = opts.key?.trim() ?? existing.apiKey ?? '';

        // Step 1: ensure we have an API key.
        if (!apiKey) {
          info('Step 1/2 — Trello API key.');
          info('Open this page in a browser, create or open a Power-Up, and copy the API key:');
          process.stdout.write('\n  ' + colorize(POWER_UPS_ADMIN_URL, 'cyan') + '\n\n');
          info('(The key is a public identifier, not a secret. The "Power-Up" is just a credential container — you do not need to publish anything.)');
          apiKey = (await prompt('Paste API key: ')).trim();
        } else if (opts.key) {
          info(`Using provided API key (${apiKey.length} chars).`);
        } else {
          info(`Reusing API key from existing config.`);
        }
        if (!apiKey) {
          error('No API key provided. Aborting.');
          process.exit(1);
        }
        if (!/^[a-f0-9]{32}$/i.test(apiKey)) {
          warn(`API key doesn't look like a 32-char hex string. Continuing anyway, but Trello will reject it if it's malformed.`);
        }

        // Step 2: ensure we have a token.
        let apiToken = opts.token?.trim() ?? '';
        if (!apiToken) {
          info('\nStep 2/2 — Trello user token.');
          const url = buildAuthorizeUrl({ apiKey, appName: opts.name });
          info('Open this URL in a browser, click "Allow", then copy the returned token:');
          process.stdout.write('\n  ' + colorize(url, 'cyan') + '\n\n');
          apiToken = (await prompt('Paste token: ', { hidden: true })).trim();
        }
        if (!apiToken) {
          error('No token provided. Aborting.');
          process.exit(1);
        }

        // Validate the pair by calling /members/me.
        try {
          const client = getClientWithCredentials({ apiKey, apiToken });
          const me = (await client.request<{ id?: string; username?: string; fullName?: string }>({
            method: 'GET',
            path: '/members/me',
            query: { fields: 'username,fullName' },
          })) ?? {};
          const path = saveConfig({ apiKey, apiToken });
          success(
            `\nLogged in as ${me.fullName ?? '<unknown>'} (@${me.username ?? '?'}). Credentials saved to ${path}.`,
          );
        } catch (err) {
          if (err instanceof TrelloApiError) {
            error(`Trello rejected the credentials (${err.status}): ${err.body || err.statusText}`);
            if (err.body?.includes('invalid key')) {
              error('Tip: the API key is wrong or has been deleted on the power-ups admin page.');
            } else if (err.body?.includes('invalid token') || err.status === 401) {
              error('Tip: ensure the token came from the URL above and was copied in full.');
            }
            process.exit(2);
          }
          throw err;
        }
      },
    );
  cmd.addHelpText(
    'after',
    `
The flow:
  1. Create / open a Power-Up at ${POWER_UPS_ADMIN_URL} → copy the API key.
  2. Visit the authorize URL the CLI prints, click Allow → copy the token.
  3. The CLI validates the pair against /members/me and writes both to
     $XDG_CONFIG_HOME/trello-cli/config.json (chmod 600).

For non-interactive use (CI, automation):
  $ trello login --key <KEY> --token <TOKEN>
or use env vars instead of \`login\`:
  $ export TRELLO_API_KEY=...; export TRELLO_API_TOKEN=...
`.trim(),
  );
}
