import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

export function registerCardCommand(program: Command): void {
  const card = program.command('card').description('Manage Trello cards.');
  card.addHelpText(
    'after',
    `
Examples:
  $ trello card create "Buy milk" --list <listId> --desc "for breakfast"
  $ trello card update <id> --name "New" --due 2026-05-01T17:00Z
  $ trello card move   <id> --list <destListId>
  $ trello card comment <id> "LGTM 👍"
  $ trello card archive <id>           # close (hide from board)
  $ trello card delete  <id>           # permanent
  $ trello card add-label <id> <labelId>
  $ trello card add-checklist <id> "Done?"
For agents: pair with \`trello where-is <name>\` or \`trello card-resolve <handle>\`
to convert names/URLs into IDs first.
`.trim(),
  );

  card
    .command('get <id>')
    .description('Show one card.')
    .option('--fields <fields>', '', 'all')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.cards.getCardsId(id, { fields: opts.fields }));
    });

  card
    .command('create <name>')
    .description('Create a card on a list.')
    .requiredOption('--list <id>', 'List ID the card belongs to')
    .option('--desc <desc>', 'Card description (markdown)')
    .option('--due <iso>', 'Due date (ISO 8601 or null)')
    .option('--start <iso>', 'Start date (ISO 8601)')
    .option('--pos <pos>', 'Position: top|bottom|<number>', 'bottom')
    .option('--members <ids>', 'Comma-separated member IDs')
    .option('--labels <ids>', 'Comma-separated label IDs')
    .option('--url-source <url>', 'Attach URL to the new card')
    .action(
      async (
        name: string,
        opts: {
          list: string;
          desc?: string;
          due?: string;
          start?: string;
          pos: string;
          members?: string;
          labels?: string;
          urlSource?: string;
        },
      ) => {
        const client = getClient();
        const query: Record<string, unknown> = {
          name,
          idList: opts.list,
          pos: opts.pos,
        };
        if (opts.desc !== undefined) query.desc = opts.desc;
        if (opts.due !== undefined) query.due = opts.due;
        if (opts.start !== undefined) query.start = opts.start;
        if (opts.members) query.idMembers = opts.members;
        if (opts.labels) query.idLabels = opts.labels;
        if (opts.urlSource) query.urlSource = opts.urlSource;
        emit(await client.cards.postCards(query));
      },
    );

  card
    .command('update <id>')
    .description('Update fields on a card.')
    .option('--name <name>')
    .option('--desc <desc>')
    .option('--closed <bool>', 'true|false (archive/unarchive)')
    .option('--list <id>', 'Move to this list ID')
    .option('--board <id>', 'Move to this board ID')
    .option('--pos <pos>', 'top|bottom|<number>')
    .option('--due <iso>', 'Due date (ISO 8601 or "null")')
    .option('--due-complete <bool>', 'true|false')
    .option('--start <iso>')
    .option('--subscribed <bool>')
    .action(
      async (
        id: string,
        opts: {
          name?: string;
          desc?: string;
          closed?: string;
          list?: string;
          board?: string;
          pos?: string;
          due?: string;
          dueComplete?: string;
          start?: string;
          subscribed?: string;
        },
      ) => {
        const client = getClient();
        const query: Record<string, unknown> = {};
        if (opts.name !== undefined) query.name = opts.name;
        if (opts.desc !== undefined) query.desc = opts.desc;
        if (opts.closed !== undefined) query.closed = opts.closed === 'true';
        if (opts.list !== undefined) query.idList = opts.list;
        if (opts.board !== undefined) query.idBoard = opts.board;
        if (opts.pos !== undefined) query.pos = opts.pos;
        if (opts.due !== undefined) query.due = opts.due === 'null' ? null : opts.due;
        if (opts.dueComplete !== undefined) query.dueComplete = opts.dueComplete === 'true';
        if (opts.start !== undefined) query.start = opts.start;
        if (opts.subscribed !== undefined) query.subscribed = opts.subscribed === 'true';
        emit(await client.cards.putCardsId(id, query));
      },
    );

  card
    .command('move <id>')
    .description('Move a card to another list (and optionally another board).')
    .requiredOption('--list <id>', 'Destination list ID')
    .option('--board <id>', 'Destination board ID (only needed if cross-board)')
    .option('--pos <pos>', 'top|bottom|<number>')
    .action(async (id: string, opts: { list: string; board?: string; pos?: string }) => {
      const client = getClient();
      const query: Record<string, unknown> = { idList: opts.list };
      if (opts.board) query.idBoard = opts.board;
      if (opts.pos) query.pos = opts.pos;
      emit(await client.cards.putCardsId(id, query));
    });

  card
    .command('archive <id>')
    .description('Archive (close) a card.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.cards.putCardsId(id, { closed: true }));
    });

  card
    .command('reopen <id>')
    .description('Reopen an archived card.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.cards.putCardsId(id, { closed: false }));
    });

  card
    .command('delete <id>')
    .description('Permanently delete a card.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.cards.deleteCardsId(id));
    });

  card
    .command('comment <id> <text>')
    .description('Post a comment on a card.')
    .action(async (id: string, text: string) => {
      const client = getClient();
      emit(await client.cards.postCardsIdActionsComments(id, { text }));
    });

  card
    .command('attach <id>')
    .description('Add an attachment to a card.')
    .option('--url <url>', 'URL to attach')
    .option('--name <name>', 'Display name for the attachment')
    .option('--mime <type>', 'MIME type override')
    .action(async (id: string, opts: { url?: string; name?: string; mime?: string }) => {
      const client = getClient();
      const query: Record<string, unknown> = {};
      if (opts.url) query.url = opts.url;
      if (opts.name) query.name = opts.name;
      if (opts.mime) query.mimeType = opts.mime;
      emit(await client.cards.postCardsIdAttachments(id, query));
    });

  card
    .command('add-member <id> <memberId>')
    .description('Assign a member to a card.')
    .action(async (id: string, memberId: string) => {
      const client = getClient();
      emit(await client.cards.postCardsIdIdmembers(id, { value: memberId }));
    });

  card
    .command('remove-member <id> <memberId>')
    .description('Unassign a member from a card.')
    .action(async (id: string, memberId: string) => {
      const client = getClient();
      emit(await client.cards.deleteIdIdmembersIdmember(id, memberId));
    });

  card
    .command('add-label <id> <labelId>')
    .description('Add an existing label to a card.')
    .action(async (id: string, labelId: string) => {
      const client = getClient();
      emit(await client.cards.postCardsIdIdlabels(id, { value: labelId }));
    });

  card
    .command('remove-label <id> <labelId>')
    .description('Remove a label from a card.')
    .action(async (id: string, labelId: string) => {
      const client = getClient();
      emit(await client.cards.deleteCardsIdIdlabelsIdlabel(id, labelId));
    });

  card
    .command('checklists <id>')
    .description("List a card's checklists.")
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.cards.getCardsIdChecklists(id));
    });

  card
    .command('add-checklist <id> <name>')
    .description('Create a new checklist on a card.')
    .action(async (id: string, name: string) => {
      const client = getClient();
      emit(await client.cards.postCardsIdChecklists(id, { name }));
    });

  card
    .command('actions <id>')
    .description("List actions (history) on a card.")
    .option('--filter <filter>', 'Comma-separated action types or "all"', 'all')
    .option('--limit <n>', 'Max actions to return', '50')
    .action(async (id: string, opts: { filter: string; limit: string }) => {
      const client = getClient();
      emit(await client.cards.getCardsIdActions(id, { filter: opts.filter, limit: opts.limit }));
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
