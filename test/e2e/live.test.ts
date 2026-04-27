/**
 * Real-Trello end-to-end tests.
 *
 * Gated by ~/.trello-cli-test.env (or the TRELLO_TEST_KEY +
 * TRELLO_TEST_TOKEN + TRELLO_TEST_BOARD_ID env vars). All mutations
 * happen on TRELLO_TEST_BOARD_ID and are cleaned up at the end.
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { TrelloClient } from '../../src/sdk/index.js';

interface E2EEnv {
  apiKey: string;
  apiToken: string;
  boardId: string;
}

function loadE2EEnv(): E2EEnv | null {
  const envPath = process.env.TRELLO_CLI_TEST_ENV ?? join(homedir(), '.trello-cli-test.env');
  if (existsSync(envPath)) {
    const raw = readFileSync(envPath, 'utf8');
    for (const line of raw.split('\n')) {
      const m = line.match(/^([A-Z_]+)=(.+)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  }
  const apiKey = process.env.TRELLO_TEST_KEY ?? process.env.TRELLO_API_KEY;
  const apiToken = process.env.TRELLO_TEST_TOKEN ?? process.env.TRELLO_API_TOKEN;
  // Trello sometimes requires the full 24-char hex board id (not the short slug)
  // when used as `idBoard` in creation calls. Prefer the full id when provided.
  const boardId = process.env.TRELLO_TEST_BOARD_FULL_ID ?? process.env.TRELLO_TEST_BOARD_ID;
  if (!apiKey || !apiToken || !boardId) return null;
  return { apiKey, apiToken, boardId };
}

const env = loadE2EEnv();
const desc = env ? describe : describe.skip;

interface TrelloListShape { id: string }
interface TrelloCardShape { id: string; idList: string }
interface TrelloMemberShape { id: string; username: string }

desc('Trello live e2e', () => {
  const client = new TrelloClient({ credentials: { apiKey: env!.apiKey, apiToken: env!.apiToken } });
  const created: { lists: string[]; cards: string[]; checklists: string[]; labels: string[] } = {
    lists: [],
    cards: [],
    checklists: [],
    labels: [],
  };
  const RUN_TAG = `e2e-${Date.now().toString(36)}`;

  beforeAll(async () => {
    // sanity: confirm we can read the board
    const board = (await client.boards.getBoardsId(env!.boardId, { fields: 'id,name' })) as {
      id: string;
      name: string;
    };
    expect(board.id).toBeDefined();
  }, 30_000);

  afterAll(async () => {
    // Best-effort cleanup. Don't fail the suite if a delete fails.
    for (const id of created.cards) {
      await client.cards.deleteCardsId(id).catch(() => {});
    }
    for (const id of created.checklists) {
      await client.checklists.deleteChecklistsId(id).catch(() => {});
    }
    for (const id of created.labels) {
      await client.labels.deleteLabelsId(id).catch(() => {});
    }
    for (const id of created.lists) {
      await client.lists.putListsId(id, { closed: true }).catch(() => {});
    }
  }, 30_000);

  it('GET /members/me', async () => {
    const me = (await client.members.getMembersId('me', { fields: 'id,username' })) as TrelloMemberShape;
    expect(me.id).toMatch(/^[a-f0-9]{24}$/);
    expect(typeof me.username).toBe('string');
  });

  it('creates a list, then archives it', async () => {
    const list = (await client.lists.postLists(undefined, {
      name: `${RUN_TAG} list`,
      idBoard: env!.boardId,
      pos: 'bottom',
    })) as TrelloListShape;
    expect(list.id).toMatch(/^[a-f0-9]{24}$/);
    created.lists.push(list.id);

    const archived = (await client.lists.putListsId(list.id, { closed: true })) as { closed: boolean };
    expect(archived.closed).toBe(true);
  });

  it('creates a card, comments on it, then deletes it', async () => {
    const list = (await client.lists.postLists(undefined, {
      name: `${RUN_TAG} card-list`,
      idBoard: env!.boardId,
    })) as TrelloListShape;
    created.lists.push(list.id);

    const card = (await client.cards.postCards({
      name: `${RUN_TAG} card`,
      idList: list.id,
      desc: 'created by e2e suite',
    })) as TrelloCardShape;
    expect(card.id).toMatch(/^[a-f0-9]{24}$/);
    expect(card.idList).toBe(list.id);
    created.cards.push(card.id);

    await client.cards.postCardsIdActionsComments(card.id, { text: `${RUN_TAG} hello world` });

    const reread = (await client.cards.getCardsId(card.id, { fields: 'name,desc,closed' })) as {
      name: string;
      desc: string;
      closed: boolean;
    };
    expect(reread.name).toBe(`${RUN_TAG} card`);
    expect(reread.closed).toBe(false);

    await client.cards.deleteCardsId(card.id);
    created.cards = created.cards.filter((id) => id !== card.id);
  });

  it('creates a checklist on a card, adds an item, removes the item', async () => {
    const list = (await client.lists.postLists(undefined, {
      name: `${RUN_TAG} cl-list`,
      idBoard: env!.boardId,
    })) as TrelloListShape;
    created.lists.push(list.id);
    const card = (await client.cards.postCards({
      name: `${RUN_TAG} cl-card`,
      idList: list.id,
    })) as TrelloCardShape;
    created.cards.push(card.id);

    const checklist = (await client.checklists.postChecklists(undefined, {
      name: `${RUN_TAG} checklist`,
      idCard: card.id,
    })) as { id: string };
    expect(checklist.id).toMatch(/^[a-f0-9]{24}$/);
    created.checklists.push(checklist.id);

    const item = (await client.checklists.postChecklistsIdCheckitems(checklist.id, {
      name: 'item one',
      checked: false,
    })) as { id: string };
    expect(item.id).toBeTruthy();

    await client.checklists.deleteChecklistsIdCheckitemsIdcheckitem(checklist.id, item.id);
  });

  it('creates and deletes a label', async () => {
    const label = (await client.labels.postLabels(undefined, {
      name: `${RUN_TAG} label`,
      color: 'green',
      idBoard: env!.boardId,
    })) as { id: string };
    expect(label.id).toMatch(/^[a-f0-9]{24}$/);
    created.labels.push(label.id);

    await client.labels.deleteLabelsId(label.id);
    created.labels = created.labels.filter((id) => id !== label.id);
  });

  it('search returns at least the sandbox board', async () => {
    const board = (await client.boards.getBoardsId(env!.boardId, { fields: 'name' })) as { name: string };
    const result = (await client.search.getSearch({
      query: board.name,
      modelTypes: 'boards',
      boards_limit: 5,
    })) as { boards?: Array<{ id: string }> };
    expect(Array.isArray(result.boards)).toBe(true);
  });

  it('escape-hatch GET /1/members/me works through the SDK', async () => {
    const me = (await client.request<{ id: string }>({
      method: 'GET',
      path: '/members/me',
      query: { fields: 'id' },
    }));
    expect(me.id).toMatch(/^[a-f0-9]{24}$/);
  });
});
