import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

export function registerListCommand(program: Command): void {
  const list = program.command('list').description('Manage Trello lists (columns).');

  list
    .command('get <id>')
    .description('Show one list.')
    .option('--fields <fields>', '', 'all')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.lists.getListsId(id, { fields: opts.fields }));
    });

  list
    .command('create <name>')
    .description('Create a new list on a board.')
    .requiredOption('--board <id>', 'Board ID the list belongs to')
    .option('--pos <pos>', 'Position: top|bottom|<number>', 'bottom')
    .action(async (name: string, opts: { board: string; pos: string }) => {
      const client = getClient();
      emit(
        await client.lists.postLists(undefined, {
          name,
          idBoard: opts.board,
          pos: opts.pos,
        }),
      );
    });

  list
    .command('update <id>')
    .description('Rename, reposition, or archive a list.')
    .option('--name <name>')
    .option('--pos <pos>')
    .option('--closed <bool>', 'true|false (archive/unarchive)')
    .option('--subscribed <bool>', 'true|false')
    .action(
      async (
        id: string,
        opts: { name?: string; pos?: string; closed?: string; subscribed?: string },
      ) => {
        const client = getClient();
        const query: Record<string, unknown> = {};
        if (opts.name !== undefined) query.name = opts.name;
        if (opts.pos !== undefined) query.pos = opts.pos;
        if (opts.closed !== undefined) query.closed = opts.closed === 'true';
        if (opts.subscribed !== undefined) query.subscribed = opts.subscribed === 'true';
        emit(await client.lists.putListsId(id, query));
      },
    );

  list
    .command('archive <id>')
    .description('Archive a list (closed=true).')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.lists.putListsId(id, { closed: true }));
    });

  list
    .command('move <id>')
    .description('Move a list to a different board.')
    .requiredOption('--board <id>', 'Destination board ID')
    .action(async (id: string, opts: { board: string }) => {
      const client = getClient();
      emit(await client.lists.putIdIdboard(id, { value: opts.board }));
    });

  list
    .command('cards <id>')
    .description('List cards in a list.')
    .option('--filter <f>', 'all|closed|none|open', 'open')
    .option('--fields <fields>', '', 'id,name,closed,due,url')
    .action(async (id: string, opts: { filter: string; fields: string }) => {
      const client = getClient();
      emit(await client.lists.getListsIdCards(id, { filter: opts.filter, fields: opts.fields }));
    });

  list
    .command('archive-all <id>')
    .description('Archive every card in a list.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.lists.postListsIdArchiveallcards(id));
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
