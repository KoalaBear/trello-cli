import { Command } from 'commander';
import { getClient } from '../client-factory.js';
import { render, info, warn } from '../output.js';
import { getGlobals } from '../globals.js';

/**
 * Multi-call composite commands. These chain several Trello API calls
 * into a single ergonomic verb so callers (especially AI agents) don't
 * have to orchestrate multiple round-trips themselves.
 */
export function registerCompositeCommands(program: Command): void {
  registerMe(program);
  registerCardFind(program);
  registerCardResolve(program);
  registerBoardCopy(program);
  registerBoardSummary(program);
  registerWhereIs(program);
  registerCardQuick(program);
}

// ---- trello me ---------------------------------------------------------
function registerMe(program: Command): void {
  program
    .command('me')
    .description('Shortcut for `member me` — show the authenticated user.')
    .option('--fields <fields>', 'Comma-separated fields', 'id,username,fullName,email,url,idOrganizations,idBoards')
    .action(async (opts: { fields: string }) => {
      const client = getClient();
      const me = await client.members.getMembersId('me', { fields: opts.fields });
      emit(me);
    });
}

// ---- trello card find <text> -------------------------------------------
function registerCardFind(program: Command): void {
  program
    .command('card-find <query>')
    .description('Search Trello and return a flat array of cards (vs. `search` which buckets by type).')
    .option('--limit <n>', 'Max cards to return', '20')
    .option('--partial', 'Match partial words')
    .option('--id-boards <ids>', 'Restrict to comma-separated board IDs')
    .option('--fields <fields>', 'Card fields to include', 'id,name,idBoard,idList,closed,due,url,shortLink')
    .action(
      async (
        query: string,
        opts: { limit: string; partial?: boolean; idBoards?: string; fields: string },
      ) => {
        const client = getClient();
        const q: Record<string, unknown> = {
          query,
          modelTypes: 'cards',
          cards_limit: opts.limit,
          card_fields: opts.fields,
        };
        if (opts.partial) q.partial = true;
        if (opts.idBoards) q.idBoards = opts.idBoards;
        const result = (await client.search.getSearch(q)) as { cards?: unknown[] };
        emit(result.cards ?? []);
      },
    );
}

// ---- trello card resolve <input> ---------------------------------------
function registerCardResolve(program: Command): void {
  program
    .command('card-resolve <input>')
    .description(
      'Resolve a card from any of: 24-char hex ID, 8-char shortLink, full Trello URL, or substring of card name.',
    )
    .option('--board <id>', 'Restrict name search to this board ID')
    .option('--fields <fields>', '', 'id,name,shortLink,url,idBoard,idList,closed')
    .action(async (input: string, opts: { board?: string; fields: string }) => {
      const client = getClient();
      const handle = parseCardHandle(input);
      let card: unknown;
      if (handle.kind === 'id' || handle.kind === 'shortLink') {
        card = await client.cards.getCardsId(handle.value, { fields: opts.fields });
      } else {
        // Free-text name: search.
        const q: Record<string, unknown> = {
          query: handle.value,
          modelTypes: 'cards',
          cards_limit: 5,
          card_fields: opts.fields,
        };
        if (opts.board) q.idBoards = opts.board;
        const r = (await client.search.getSearch(q)) as { cards?: Array<Record<string, unknown>> };
        const matches = r.cards ?? [];
        if (matches.length === 0) {
          warn(`No cards matched "${handle.value}".`);
          process.exit(1);
        }
        if (matches.length > 1) {
          info(`Multiple matches; returning the first. Use --board to narrow.`);
        }
        card = matches[0];
      }
      emit(card);
    });
}

interface CardHandle {
  kind: 'id' | 'shortLink' | 'name';
  value: string;
}

function parseCardHandle(input: string): CardHandle {
  const trimmed = input.trim();
  // Full URL?
  const urlMatch = trimmed.match(/^https?:\/\/trello\.com\/c\/([A-Za-z0-9]+)/);
  if (urlMatch) return { kind: 'shortLink', value: urlMatch[1] };
  // 24-char hex MongoDB-style id.
  if (/^[a-f0-9]{24}$/i.test(trimmed)) return { kind: 'id', value: trimmed };
  // 8-char short link (Trello shortLinks are 8 chars).
  if (/^[A-Za-z0-9]{8}$/.test(trimmed)) return { kind: 'shortLink', value: trimmed };
  return { kind: 'name', value: trimmed };
}

// ---- trello board-copy <src> <name> ------------------------------------
function registerBoardCopy(program: Command): void {
  program
    .command('board-copy <sourceBoardId> <newName>')
    .description('Duplicate a board (cards, lists, labels). Backed by POST /boards with idBoardSource.')
    .option('--org <id>', 'Place the copy under this workspace ID')
    .option('--keep-cards <bool>', 'Copy cards from source (true|false)', 'true')
    .option('--keep-from <fields>', 'Comma list: cards,labels,members,checklists,powerUps', 'cards')
    .action(
      async (
        src: string,
        newName: string,
        opts: { org?: string; keepCards: string; keepFrom: string },
      ) => {
        const client = getClient();
        const query: Record<string, unknown> = {
          name: newName,
          idBoardSource: src,
          keepFromSource: opts.keepCards === 'true' ? opts.keepFrom : 'none',
        };
        if (opts.org) query.idOrganization = opts.org;
        emit(await client.boards.postBoards(query));
      },
    );
}

// ---- trello board-summary <id> -----------------------------------------
function registerBoardSummary(program: Command): void {
  program
    .command('board-summary <boardId>')
    .description(
      'Aggregate snapshot of a board: name, lists with card counts, recent actions. Performs 4 API calls in parallel.',
    )
    .option('--actions <n>', 'Number of recent actions to include', '10')
    .action(async (boardId: string, opts: { actions: string }) => {
      const client = getClient();
      const [board, lists, cards, actions] = await Promise.all([
        client.boards.getBoardsId(boardId, { fields: 'id,name,desc,closed,url,idOrganization' }) as Promise<{
          id: string;
          name: string;
          desc?: string;
          closed: boolean;
          url: string;
          idOrganization?: string;
        }>,
        client.boards.getBoardsIdLists(boardId, { filter: 'open', fields: 'id,name,closed' }) as Promise<
          Array<{ id: string; name: string; closed: boolean }>
        >,
        client.boards.getBoardsIdCards(boardId, {
          filter: 'open',
          fields: 'id,name,idList,closed,due',
        }) as Promise<Array<{ id: string; name: string; idList: string; closed: boolean; due: string | null }>>,
        client.boards.getBoardsIdActions(boardId, {
          limit: opts.actions,
          filter: 'all',
        }) as Promise<Array<{ id: string; type: string; date: string; memberCreator?: { username: string } }>>,
      ]);

      const cardsByList = new Map<string, number>();
      for (const c of cards) {
        cardsByList.set(c.idList, (cardsByList.get(c.idList) ?? 0) + 1);
      }
      const summary = {
        board: { id: board.id, name: board.name, url: board.url, closed: board.closed, desc: board.desc },
        lists: lists.map((l) => ({ id: l.id, name: l.name, cardCount: cardsByList.get(l.id) ?? 0 })),
        cardTotal: cards.length,
        cardsOverdue: cards.filter((c) => c.due && new Date(c.due).getTime() < Date.now()).length,
        recentActions: actions.map((a) => ({
          id: a.id,
          type: a.type,
          date: a.date,
          by: a.memberCreator?.username ?? '?',
        })),
      };
      emit(summary);
    });
}

// ---- trello where-is <cardInput> ---------------------------------------
function registerWhereIs(program: Command): void {
  program
    .command('where-is <cardInput>')
    .description(
      'Resolve a card and report its board+list path: useful when you only have a card name or short URL.',
    )
    .option('--board <id>', 'Restrict name search to this board ID')
    .action(async (input: string, opts: { board?: string }) => {
      const client = getClient();
      const handle = parseCardHandle(input);
      let cardId: string;
      if (handle.kind === 'id' || handle.kind === 'shortLink') {
        cardId = handle.value;
      } else {
        const q: Record<string, unknown> = {
          query: handle.value,
          modelTypes: 'cards',
          cards_limit: 1,
          card_fields: 'id',
        };
        if (opts.board) q.idBoards = opts.board;
        const r = (await client.search.getSearch(q)) as { cards?: Array<{ id: string }> };
        if (!r.cards || r.cards.length === 0) {
          warn(`No card matched "${handle.value}".`);
          process.exit(1);
        }
        cardId = r.cards[0].id;
      }
      const card = (await client.cards.getCardsId(cardId, {
        fields: 'id,name,idBoard,idList,shortLink,url',
      })) as { id: string; name: string; idBoard: string; idList: string; shortLink: string; url: string };
      const [board, list] = await Promise.all([
        client.boards.getBoardsId(card.idBoard, { fields: 'id,name,url' }) as Promise<{
          id: string;
          name: string;
          url: string;
        }>,
        client.lists.getListsId(card.idList, { fields: 'id,name' }) as Promise<{
          id: string;
          name: string;
        }>,
      ]);
      emit({
        card: { id: card.id, name: card.name, shortLink: card.shortLink, url: card.url },
        list: { id: list.id, name: list.name },
        board: { id: board.id, name: board.name, url: board.url },
      });
    });
}

// ---- trello card-quick <name> ------------------------------------------
function registerCardQuick(program: Command): void {
  program
    .command('card-quick <name>')
    .description(
      'Create a card by board name + list name (no IDs needed). Resolves names to IDs via 2 lookups.',
    )
    .requiredOption('--board <name|id>', 'Board name or ID')
    .requiredOption('--list <name|id>', 'List name or ID on that board')
    .option('--desc <desc>', 'Card description (markdown)')
    .option('--due <iso>', 'Due date (ISO 8601)')
    .option('--pos <pos>', 'top|bottom|<number>', 'top')
    .action(
      async (
        name: string,
        opts: { board: string; list: string; desc?: string; due?: string; pos: string },
      ) => {
        const client = getClient();
        const boardId = await resolveBoardId(client, opts.board);
        const listId = await resolveListId(client, boardId, opts.list);
        const query: Record<string, unknown> = { name, idList: listId, pos: opts.pos };
        if (opts.desc !== undefined) query.desc = opts.desc;
        if (opts.due !== undefined) query.due = opts.due;
        emit(await client.cards.postCards(query));
      },
    );
}

async function resolveBoardId(client: ReturnType<typeof getClient>, input: string): Promise<string> {
  if (/^[a-f0-9]{24}$/i.test(input)) return input;
  // Try short id first (Trello accepts short slugs as well via /boards/{shortId}).
  if (/^[A-Za-z0-9]{8}$/.test(input)) return input;
  const boards = (await client.members.getMembersIdBoards('me', {
    filter: 'open',
    fields: 'id,name',
  })) as Array<{ id: string; name: string }>;
  const exact = boards.find((b) => b.name === input);
  if (exact) return exact.id;
  const ci = boards.find((b) => b.name.toLowerCase() === input.toLowerCase());
  if (ci) return ci.id;
  const partial = boards.filter((b) => b.name.toLowerCase().includes(input.toLowerCase()));
  if (partial.length === 1) return partial[0].id;
  if (partial.length === 0) throw new Error(`No board matches "${input}".`);
  throw new Error(`Multiple boards match "${input}": ${partial.map((b) => b.name).join(', ')}`);
}

async function resolveListId(
  client: ReturnType<typeof getClient>,
  boardId: string,
  input: string,
): Promise<string> {
  if (/^[a-f0-9]{24}$/i.test(input)) return input;
  const lists = (await client.boards.getBoardsIdLists(boardId, {
    filter: 'open',
    fields: 'id,name',
  })) as Array<{ id: string; name: string }>;
  const exact = lists.find((l) => l.name === input);
  if (exact) return exact.id;
  const ci = lists.find((l) => l.name.toLowerCase() === input.toLowerCase());
  if (ci) return ci.id;
  throw new Error(
    `No list named "${input}" on board ${boardId}. Lists: ${lists.map((l) => l.name).join(', ')}`,
  );
}

function emit(result: unknown): void {
  const g = getGlobals();
  render(result, { format: g.format, fields: g.fields, pretty: g.pretty });
}
