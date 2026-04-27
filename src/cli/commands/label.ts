import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

export function registerLabelCommand(program: Command): void {
  const label = program.command('label').description('Manage Trello labels.');

  label
    .command('list <boardId>')
    .description('List labels on a board.')
    .option('--fields <fields>', '', 'id,name,color')
    .action(async (boardId: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.boards.getBoardsIdLabels(boardId, { fields: opts.fields }));
    });

  label
    .command('get <id>')
    .description('Show one label.')
    .option('--fields <fields>', '', 'all')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.labels.getLabelsId(id, { fields: opts.fields }));
    });

  label
    .command('create <name>')
    .description('Create a label on a board.')
    .requiredOption('--board <id>', 'Board ID')
    .option('--color <color>', 'Label color (yellow, purple, blue, red, green, orange, black, sky, pink, lime, null for none)', 'null')
    .action(async (name: string, opts: { board: string; color: string }) => {
      const client = getClient();
      emit(
        await client.labels.postLabels(undefined, {
          name,
          color: opts.color === 'null' ? null : opts.color,
          idBoard: opts.board,
        }),
      );
    });

  label
    .command('update <id>')
    .description('Update a label.')
    .option('--name <name>')
    .option('--color <color>')
    .action(async (id: string, opts: { name?: string; color?: string }) => {
      const client = getClient();
      const query: Record<string, unknown> = {};
      if (opts.name !== undefined) query.name = opts.name;
      if (opts.color !== undefined) query.color = opts.color === 'null' ? null : opts.color;
      emit(await client.labels.putLabelsId(id, query));
    });

  label
    .command('delete <id>')
    .description('Delete a label.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.labels.deleteLabelsId(id));
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
