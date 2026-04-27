import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';
import { requireCredentials } from '../config.js';

export function registerWebhookCommand(program: Command): void {
  const wh = program.command('webhook').description('Manage Trello webhooks.');

  wh.command('list')
    .description("List the authenticated user's webhooks.")
    .action(async () => {
      const client = getClient();
      const { apiToken } = requireCredentials();
      emit(await client.tokens.getTokensTokenWebhooks(apiToken));
    });

  wh.command('get <id>')
    .description('Show one webhook.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.webhooks.getWebhooksId(id));
    });

  wh.command('create <callbackUrl> <idModel>')
    .description('Create a webhook attached to any Trello model (board, card, list, ...).')
    .option('--description <desc>', 'Display description')
    .option('--active <bool>', 'true|false', 'true')
    .action(
      async (
        callbackURL: string,
        idModel: string,
        opts: { description?: string; active: string },
      ) => {
        const client = getClient();
        const query: Record<string, unknown> = {
          callbackURL,
          idModel,
          active: opts.active === 'true',
        };
        if (opts.description) query.description = opts.description;
        emit(await client.webhooks.postWebhooks(query));
      },
    );

  wh.command('update <id>')
    .description('Update a webhook.')
    .option('--callback-url <url>')
    .option('--description <desc>')
    .option('--id-model <id>')
    .option('--active <bool>', 'true|false')
    .action(
      async (
        id: string,
        opts: { callbackUrl?: string; description?: string; idModel?: string; active?: string },
      ) => {
        const client = getClient();
        const query: Record<string, unknown> = {};
        if (opts.callbackUrl !== undefined) query.callbackURL = opts.callbackUrl;
        if (opts.description !== undefined) query.description = opts.description;
        if (opts.idModel !== undefined) query.idModel = opts.idModel;
        if (opts.active !== undefined) query.active = opts.active === 'true';
        emit(await client.webhooks.putWebhooksId(id, query));
      },
    );

  wh.command('delete <id>')
    .description('Delete a webhook.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.webhooks.deleteWebhooksId(id));
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
