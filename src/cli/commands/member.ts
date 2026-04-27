import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

export function registerMemberCommand(program: Command): void {
  const m = program.command('member').description('Read Trello members (users).');

  m.command('me')
    .description('Show the authenticated user.')
    .option('--fields <fields>', '', 'all')
    .action(async (opts: { fields: string }) => {
      const client = getClient();
      emit(await client.members.getMembersId('me', { fields: opts.fields }));
    });

  m.command('get <idOrUsername>')
    .description('Show a member by ID or username.')
    .option('--fields <fields>', '', 'all')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.members.getMembersId(id, { fields: opts.fields }));
    });

  m.command('boards <idOrUsername>')
    .description('List boards a member belongs to.')
    .option('--filter <f>', 'all|closed|members|open|organization|public|starred', 'open')
    .option('--fields <fields>', '', 'id,name,url,closed,idOrganization')
    .action(async (id: string, opts: { filter: string; fields: string }) => {
      const client = getClient();
      emit(await client.members.getMembersIdBoards(id, { filter: opts.filter, fields: opts.fields }));
    });

  m.command('cards <idOrUsername>')
    .description("List cards assigned to a member.")
    .option('--filter <f>', 'all|closed|none|open|visible', 'open')
    .option('--fields <fields>', '', 'id,name,idList,closed,due,url')
    .action(async (id: string, opts: { filter: string; fields: string }) => {
      const client = getClient();
      emit(await client.members.getMembersIdCards(id, { filter: opts.filter, fields: opts.fields }));
    });

  m.command('organizations <idOrUsername>')
    .description("List workspaces (organizations) a member belongs to.")
    .option('--fields <fields>', '', 'id,displayName,name,desc,url')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.members.getMembersIdOrganizations(id, { fields: opts.fields }));
    });

  m.command('notifications')
    .description("List the authenticated user's notifications.")
    .option('--filter <f>', 'all|unread|<comma-list>', 'all')
    .option('--read-filter <f>', 'all|read|unread', 'all')
    .option('--limit <n>', 'Max notifications', '50')
    .action(async (opts: { filter: string; readFilter: string; limit: string }) => {
      const client = getClient();
      emit(
        await client.members.getMembersIdNotifications('me', {
          filter: opts.filter,
          read_filter: opts.readFilter,
          limit: opts.limit,
        }),
      );
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
