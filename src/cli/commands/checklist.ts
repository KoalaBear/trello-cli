import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

export function registerChecklistCommand(program: Command): void {
  const cl = program.command('checklist').description('Manage Trello checklists.');

  cl.command('get <id>')
    .description('Show one checklist.')
    .option('--fields <fields>', '', 'all')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.checklists.getChecklistsId(id, { fields: opts.fields }));
    });

  cl.command('create <name>')
    .description('Create a checklist on a card.')
    .requiredOption('--card <id>', 'Card ID')
    .option('--pos <pos>', 'top|bottom|<number>', 'bottom')
    .action(async (name: string, opts: { card: string; pos: string }) => {
      const client = getClient();
      emit(
        await client.checklists.postChecklists(undefined, {
          name,
          idCard: opts.card,
          pos: opts.pos,
        }),
      );
    });

  cl.command('delete <id>')
    .description('Delete a checklist.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.checklists.deleteChecklistsId(id));
    });

  cl.command('items <id>')
    .description("List a checklist's items.")
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.checklists.getChecklistsIdCheckitems(id));
    });

  cl.command('add-item <checklistId> <name>')
    .description('Add a check-item to a checklist.')
    .option('--pos <pos>', 'top|bottom|<number>', 'bottom')
    .option('--checked <bool>', 'true|false', 'false')
    .action(
      async (checklistId: string, name: string, opts: { pos: string; checked: string }) => {
        const client = getClient();
        emit(
          await client.checklists.postChecklistsIdCheckitems(checklistId, {
            name,
            pos: opts.pos,
            checked: opts.checked === 'true',
          }),
        );
      },
    );

  cl.command('remove-item <checklistId> <itemId>')
    .description('Remove a check-item from a checklist.')
    .action(async (checklistId: string, itemId: string) => {
      const client = getClient();
      emit(
        await client.checklists.deleteChecklistsIdCheckitemsIdcheckitem(checklistId, itemId),
      );
    });

  cl.command('check <cardId> <checkItemId>')
    .description('Mark a check-item complete (or update via --state).')
    .option('--state <state>', 'complete|incomplete', 'complete')
    .action(async (cardId: string, checkItemId: string, opts: { state: string }) => {
      const client = getClient();
      emit(
        await client.cards.putCardsIdCheckitemIdcheckitem(cardId, checkItemId, {
          state: opts.state,
        }),
      );
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
