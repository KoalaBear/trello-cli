import { Command } from 'commander';
import { getVersion } from '../shared/version.js';
import { applyGlobalOptions } from './globals.js';
import { error, colorize } from './output.js';
import { TrelloApiError, TrelloAuthError } from '../sdk/errors.js';
import { registerLoginCommand } from './commands/login.js';
import { registerLogoutCommand } from './commands/logout.js';
import { registerConfigCommand } from './commands/config.js';
import { registerApiCommand } from './commands/api.js';
import { registerBoardCommand } from './commands/board.js';
import { registerListCommand } from './commands/list.js';
import { registerCardCommand } from './commands/card.js';
import { registerMemberCommand } from './commands/member.js';
import { registerOrganizationCommand } from './commands/organization.js';
import { registerLabelCommand } from './commands/label.js';
import { registerWebhookCommand } from './commands/webhook.js';
import { registerSearchCommand } from './commands/search.js';
import { registerChecklistCommand } from './commands/checklist.js';
import { registerCompositeCommands } from './commands/composite.js';

/**
 * Build the commander program. Exported so tests can drive it without
 * touching process.exit.
 */
export function buildProgram(): Command {
  const program = new Command();
  program
    .name('trello')
    .description(
      'CLI + SDK for the Trello REST API. Designed for both humans and AI agents.\n' +
        '\n' +
        'AUTH:  run `trello login` once (paste a token from the URL it prints), or set\n' +
        '       TRELLO_API_KEY + TRELLO_API_TOKEN env vars. Tokens are stored at\n' +
        '       $XDG_CONFIG_HOME/trello-cli/config.json (chmod 600 on POSIX).\n' +
        '\n' +
        'OUTPUT: pretty table by default. Pass --json (or --csv) for machine-readable\n' +
        '        output. Agents and scripts should always use --json.\n' +
        '\n' +
        'EXIT CODES: 0 success | 1 user/CLI error | 2 Trello API error.',
    )
    .version(getVersion(), '-v, --version', 'Print version and exit')
    .option('--json', 'Emit JSON (recommended for scripts and AI agents)')
    .option('--csv', 'Emit CSV (RFC 4180)')
    .option('--raw', 'Emit raw response body, no formatting')
    .option('--no-pretty', 'Compact JSON output (combine with --json)')
    .option('--fields <fields>', 'Comma-separated columns/JSON keys to keep')
    .option('--debug', 'Print redacted HTTP req/resp to stderr')
    .hook('preAction', (thisCommand) => {
      applyGlobalOptions(thisCommand.opts());
    });

  program.addHelpText(
    'after',
    `
Examples:
  $ trello login                                # one-time auth
  $ trello me --json                            # who am I?
  $ trello board list --json                    # boards I can see
  $ trello board summary <boardId> --json       # multi-call snapshot
  $ trello card-quick "Buy milk" --board "My Board" --list "To do"
  $ trello card-find "renewal" --json           # flat search → cards[]
  $ trello card-resolve "https://trello.com/c/abc12345" --json
  $ trello where-is "Buy milk" --json           # which board+list?
  $ trello api GET /members/me/notifications --json
  $ trello card update <id> --due 2026-05-01T17:00Z

Tips for AI agents:
  • Always pass --json. Output schemas mirror Trello's REST responses.
  • Use the composite verbs (card-quick, card-find, where-is, board-summary,
    card-resolve, board-copy) to avoid orchestrating multiple round-trips
    yourself. They're documented under \`trello <verb> --help\`.
  • For anything not covered by a curated verb, use \`trello api METHOD /path\`.
  • On 401/403, ask the user to run \`trello login\`. Don't try to recover.
`.trim(),
  );

  registerLoginCommand(program);
  registerLogoutCommand(program);
  registerConfigCommand(program);
  registerApiCommand(program);
  registerCompositeCommands(program);
  registerBoardCommand(program);
  registerListCommand(program);
  registerCardCommand(program);
  registerMemberCommand(program);
  registerOrganizationCommand(program);
  registerLabelCommand(program);
  registerWebhookCommand(program);
  registerSearchCommand(program);
  registerChecklistCommand(program);

  return program;
}

/**
 * Run the CLI. Catches errors and maps them to friendly exit codes.
 *   0 - success
 *   1 - user/CLI error (auth missing, bad args, IO)
 *   2 - Trello API error
 */
export async function run(argv: string[] = process.argv): Promise<never> {
  const program = buildProgram();
  try {
    await program.parseAsync(argv);
    process.exit(0);
  } catch (err) {
    handleError(err);
    process.exit(99);
  }
}

function handleError(err: unknown): never {
  if (err instanceof TrelloApiError) {
    error(`Trello API ${err.status} ${err.statusText}`);
    if (err.body) error(err.body);
    if (err.isAuthError) {
      error('Tip: token expired or invalid? Run `trello login` to re-authenticate.');
    }
    process.exit(2);
  }
  if (err instanceof TrelloAuthError) {
    error(err.message);
    process.exit(1);
  }
  if (err instanceof Error) {
    error(err.message);
    if (process.env.TRELLO_CLI_DEBUG || process.env.DEBUG) {
      process.stderr.write(colorize(err.stack ?? '', 'gray') + '\n');
    }
    process.exit(1);
  }
  error(String(err));
  process.exit(1);
}
