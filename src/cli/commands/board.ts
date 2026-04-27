import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

/**
 * Curated `trello board *` commands. Backed by generated SDK methods,
 * but exposed with friendly names and just the common flags.
 */
export function registerBoardCommand(program: Command): void {
  const board = program.command('board').description('Manage Trello boards.');
  board.addHelpText(
    'after',
    `
Examples:
  $ trello board list                        # boards I can see
  $ trello board get <id>                    # full board detail
  $ trello board lists <id>                  # columns on the board
  $ trello board cards <id> --filter open    # cards on the board
  $ trello board create "New Board" --org <workspaceId>
  $ trello board archive <id>                # close (reversible)
For a richer one-shot view, use \`trello board-summary <id>\`.
`.trim(),
  );

  board
    .command('list')
    .description('List boards visible to the authenticated user.')
    .option('--filter <filter>', 'Filter (all|closed|members|open|organization|public|starred)', 'open')
    .option('--fields <fields>', 'Comma-separated fields to fetch', 'id,name,url,closed,idOrganization')
    .action(async (opts: { filter: string; fields: string }) => {
      const client = getClient();
      const result = await client.members.getMembersIdBoards('me', {
        filter: opts.filter,
        fields: opts.fields,
      });
      emit(result);
    });

  board
    .command('get <id>')
    .description('Show details for one board.')
    .option('--fields <fields>', 'Comma-separated fields', 'all')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      const result = await client.boards.getBoardsId(id, { fields: opts.fields });
      emit(result);
    });

  board
    .command('create <name>')
    .description('Create a new board.')
    .option('--desc <desc>', 'Board description')
    .option('--org <id>', 'Organization (workspace) ID to create the board under')
    .option('--default-lists <bool>', 'Create default lists (To Do/Doing/Done)', 'true')
    .option('--default-labels <bool>', 'Create default labels', 'true')
    .option('--background <color>', 'Board background (e.g. blue, sky, lime)', undefined)
    .action(
      async (
        name: string,
        opts: { desc?: string; org?: string; defaultLists: string; defaultLabels: string; background?: string },
      ) => {
        const client = getClient();
        const result = await client.boards.postBoards(undefined, {
          name,
          desc: opts.desc,
          idOrganization: opts.org,
          defaultLists: opts.defaultLists === 'true',
          defaultLabels: opts.defaultLabels === 'true',
          prefs_background: opts.background,
        } as any);
        emit(result);
      },
    );

  board
    .command('update <id>')
    .description('Update fields on a board.')
    .option('--name <name>')
    .option('--desc <desc>')
    .option('--closed <bool>', 'Close (archive) or reopen the board (true|false)')
    .option('--subscribed <bool>', 'Subscribe/unsubscribe (true|false)')
    .action(
      async (
        id: string,
        opts: { name?: string; desc?: string; closed?: string; subscribed?: string },
      ) => {
        const client = getClient();
        const query: Record<string, unknown> = {};
        if (opts.name !== undefined) query.name = opts.name;
        if (opts.desc !== undefined) query.desc = opts.desc;
        if (opts.closed !== undefined) query.closed = opts.closed === 'true';
        if (opts.subscribed !== undefined) query.subscribed = opts.subscribed === 'true';
        const result = await client.boards.putBoardsId(id, query as any);
        emit(result);
      },
    );

  board
    .command('archive <id>')
    .description('Archive (close) a board. Equivalent to update --closed=true.')
    .action(async (id: string) => {
      const client = getClient();
      const result = await client.boards.putBoardsId(id, { closed: true } as any);
      emit(result);
    });

  board
    .command('reopen <id>')
    .description('Reopen an archived board.')
    .action(async (id: string) => {
      const client = getClient();
      const result = await client.boards.putBoardsId(id, { closed: false } as any);
      emit(result);
    });

  board
    .command('delete <id>')
    .description('Permanently delete a board.')
    .action(async (id: string) => {
      const client = getClient();
      const result = await client.boards.deleteBoardsId(id);
      emit(result);
    });

  board
    .command('lists <id>')
    .description("List the board's lists.")
    .option('--filter <f>', 'all|closed|none|open', 'open')
    .option('--fields <fields>', '', 'id,name,closed,pos,idBoard')
    .action(async (id: string, opts: { filter: string; fields: string }) => {
      const client = getClient();
      const result = await client.boards.getBoardsIdLists(id, {
        filter: opts.filter,
        fields: opts.fields,
      });
      emit(result);
    });

  board
    .command('cards <id>')
    .description("List cards on the board.")
    .option('--filter <f>', 'all|closed|none|open|visible', 'open')
    .option('--fields <fields>', '', 'id,name,idList,closed,due,url')
    .action(async (id: string, opts: { filter: string; fields: string }) => {
      const client = getClient();
      const result = await client.boards.getBoardsIdCards(id, {
        filter: opts.filter,
        fields: opts.fields,
      });
      emit(result);
    });

  board
    .command('members <id>')
    .description("List members of a board.")
    .option('--fields <fields>', '', 'id,username,fullName')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      const result = await client.boards.getBoardsIdMembers(id, { fields: opts.fields });
      emit(result);
    });

  board
    .command('labels <id>')
    .description("List labels for a board.")
    .option('--fields <fields>', '', 'id,name,color')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      const result = await client.boards.getBoardsIdLabels(id, { fields: opts.fields } as any);
      emit(result);
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
