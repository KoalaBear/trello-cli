import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render } from '../output.js';
import { getGlobals } from '../globals.js';

export function registerSearchCommand(program: Command): void {
  program
    .command('search <query>')
    .description('Search Trello (cards, boards, organizations, members).')
    .option('--types <types>', 'Comma list of: actions,boards,cards,members,organizations', 'cards,boards')
    .option('--cards-limit <n>', 'Max cards', '20')
    .option('--boards-limit <n>', 'Max boards', '20')
    .option('--organizations-limit <n>', 'Max workspaces', '10')
    .option('--members-limit <n>', 'Max members', '20')
    .option('--partial', 'Match partial words')
    .option('--id-boards <ids>', 'Comma-separated board IDs to scope search', undefined)
    .option('--id-organizations <ids>', 'Comma-separated organization IDs to scope', undefined)
    .action(
      async (
        query: string,
        opts: {
          types: string;
          cardsLimit: string;
          boardsLimit: string;
          organizationsLimit: string;
          membersLimit: string;
          partial?: boolean;
          idBoards?: string;
          idOrganizations?: string;
        },
      ) => {
        const client = getClient();
        const q: Record<string, unknown> = {
          query,
          modelTypes: opts.types,
          cards_limit: opts.cardsLimit,
          boards_limit: opts.boardsLimit,
          organizations_limit: opts.organizationsLimit,
          members_limit: opts.membersLimit,
        };
        if (opts.partial) q.partial = true;
        if (opts.idBoards) q.idBoards = opts.idBoards;
        if (opts.idOrganizations) q.idOrganizations = opts.idOrganizations;
        const result = await client.search.getSearch(q);
        const g = getGlobals();
        // Search result is a multi-bucket object; default to JSON unless user picked a flat format.
        const fmt = g.format === 'table' ? 'json' : g.format;
        render(result, { format: fmt, fields: g.fields, pretty: g.pretty });
      },
    );

  program
    .command('search-members <query>')
    .description('Search Trello members by username/full name.')
    .option('--limit <n>', '', '20')
    .option('--id-board <id>', 'Restrict to board')
    .option('--id-organization <id>', 'Restrict to workspace')
    .action(
      async (query: string, opts: { limit: string; idBoard?: string; idOrganization?: string }) => {
        const client = getClient();
        const q: Record<string, unknown> = { query, limit: opts.limit };
        if (opts.idBoard) q.idBoard = opts.idBoard;
        if (opts.idOrganization) q.idOrganization = opts.idOrganization;
        const result = await client.search.getSearchMembers(q);
        const g = getGlobals();
        render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
      },
    );
}
