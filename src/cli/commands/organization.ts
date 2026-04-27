import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

export function registerOrganizationCommand(program: Command): void {
  const org = program
    .command('org')
    .alias('organization')
    .description('Manage Trello workspaces (organizations).');

  org
    .command('list')
    .description("List the authenticated user's workspaces.")
    .option('--fields <fields>', '', 'id,displayName,name,desc,url')
    .action(async (opts: { fields: string }) => {
      const client = getClient();
      emit(await client.members.getMembersIdOrganizations('me', { fields: opts.fields }));
    });

  org
    .command('get <id>')
    .description('Show one workspace.')
    .option('--fields <fields>', '', 'all')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(await client.organizations.getOrganizationsId(id, { fields: opts.fields }));
    });

  org
    .command('create <displayName>')
    .description('Create a new workspace.')
    .option('--name <slug>', 'URL-friendly name slug')
    .option('--desc <desc>')
    .option('--website <url>')
    .action(async (displayName: string, opts: { name?: string; desc?: string; website?: string }) => {
      const client = getClient();
      const query: Record<string, unknown> = { displayName };
      if (opts.name) query.name = opts.name;
      if (opts.desc) query.desc = opts.desc;
      if (opts.website) query.website = opts.website;
      emit(await client.organizations.postOrganizations(query));
    });

  org
    .command('update <id>')
    .description('Update a workspace.')
    .option('--display-name <name>')
    .option('--desc <desc>')
    .option('--website <url>')
    .action(
      async (id: string, opts: { displayName?: string; desc?: string; website?: string }) => {
        const client = getClient();
        const query: Record<string, unknown> = {};
        if (opts.displayName !== undefined) query.displayName = opts.displayName;
        if (opts.desc !== undefined) query.desc = opts.desc;
        if (opts.website !== undefined) query.website = opts.website;
        emit(await client.organizations.putOrganizationsId(id, query));
      },
    );

  org
    .command('delete <id>')
    .description('Permanently delete a workspace.')
    .action(async (id: string) => {
      const client = getClient();
      emit(await client.organizations.deleteOrganizationsId(id));
    });

  org
    .command('boards <id>')
    .description("List boards in a workspace.")
    .option('--filter <f>', 'all|open|closed', 'open')
    .option('--fields <fields>', '', 'id,name,url,closed')
    .action(async (id: string, opts: { filter: string; fields: string }) => {
      const client = getClient();
      emit(
        await client.organizations.getOrganizationsIdBoards(id, {
          filter: opts.filter,
          fields: opts.fields,
        }),
      );
    });

  org
    .command('members <id>')
    .description("List members of a workspace.")
    .option('--fields <fields>', '', 'id,username,fullName')
    .action(async (id: string, opts: { fields: string }) => {
      const client = getClient();
      emit(
        await client.organizations.getOrganizationsIdMembers(id, { fields: opts.fields }),
      );
    });
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
