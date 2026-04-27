# trello-rest-cli

Cross-platform Node.js **CLI** and **TypeScript SDK** for the [Trello REST API](https://developer.atlassian.com/cloud/trello/rest/).

- **Full API coverage** — 256 endpoints across 18 resource families, generated from Atlassian's official OpenAPI spec.
- **Curated commands** — pleasant verbs for the common 80% (`trello board list`, `trello card create`, `trello card move`, …).
- **Generic escape hatch** — `trello api METHOD /path` reaches every endpoint, including ones not surfaced as a curated command.
- **Zero HTTP dependencies** — uses Node 20+ native `fetch`. Only runtime deps are `commander`, `cli-table3`, and `picocolors`.
- **Strongly typed** — every resource method has a typed signature; the package ships its `.d.ts` for SDK consumers.
- **Auto-retry** — 429 with `Retry-After` and 5xx with exponential backoff (max 3 attempts).
- **Claude Code integration** — ships an opinionated `.claude/skills/trello-cli.md` so AI assistants in this repo know how to drive the CLI.

## Install

```bash
npm install -g trello-rest-cli
```

Requires **Node ≥ 20**.

## Quick start

```bash
trello login                          # one-time: paste a token
trello board list                     # boards you can see
trello board lists <board-id>         # lists (columns) on a board
trello card create "Buy milk" --list <list-id>
trello card move   <card-id> --list <other-list-id>
trello search      "renewal"          # search across cards, boards, members
trello api GET     /members/me        # generic escape hatch
```

Pass `--json`, `--csv`, or `--fields col1,col2` to any command for machine-readable output.

## Authentication

Trello requires both an **API key** (identifies the integration) and a **user token** (identifies the user). Both are supplied by you — nothing is bundled, so nothing can break out from under you.

`trello login` is a two-step interactive wizard:

1. Visit https://trello.com/power-ups/admin → create or open a Power-Up → copy the **API key**. Paste it.
2. The CLI prints an authorize URL pre-filled with that key. Visit it, click **Allow**, copy the **token** that appears. Paste it.

The CLI validates the pair against `/members/me` and writes them to:

- POSIX → `$XDG_CONFIG_HOME/trello-cli/config.json` (or `~/.config/trello-cli/config.json`), chmod `600`.
- Windows → `%APPDATA%\trello-cli\config.json`.

Resolution order at runtime (key and token resolve independently):

1. `TRELLO_API_KEY` / `TRELLO_API_TOKEN` env vars (good for CI/scripts)
2. The config file written by `trello login`

Non-interactive setup: `trello login --key <KEY> --token <TOKEN>`.

`trello config show` prints the resolved config (secrets redacted).
`trello logout` deletes the config file.

## Command surface

| Group         | Commands                                                                                  |
| ------------- | ----------------------------------------------------------------------------------------- |
| Auth          | `login`, `logout`, `config show \| path \| get \| set \| unset \| clear`                  |
| Boards        | `board list \| get \| create \| update \| archive \| reopen \| delete \| lists \| cards \| members \| labels` |
| Lists         | `list get \| create \| update \| archive \| move \| cards \| archive-all`                 |
| Cards         | `card get \| create \| update \| move \| archive \| reopen \| delete \| comment \| attach \| add-member \| remove-member \| add-label \| remove-label \| checklists \| add-checklist \| actions` |
| Members       | `member me \| get \| boards \| cards \| organizations \| notifications`                   |
| Workspaces    | `org list \| get \| create \| update \| delete \| boards \| members`                      |
| Labels        | `label list \| get \| create \| update \| delete`                                         |
| Webhooks      | `webhook list \| get \| create \| update \| delete`                                       |
| Search        | `search`, `search-members`                                                                |
| Checklists    | `checklist get \| create \| delete \| items \| add-item \| remove-item \| check`          |
| Generic       | `api <method> <path> [-q key=val] [-d body] [--input-json file]`                          |

Run any command with `-h` for full options.

## Output formats

| Flag                 | Meaning                                                |
| -------------------- | ------------------------------------------------------ |
| (default)            | Pretty ASCII table                                     |
| `--json`             | Pretty-printed JSON                                    |
| `--no-pretty`        | Compact JSON (use with `--json`)                       |
| `--csv`              | RFC-4180 CSV                                           |
| `--raw`              | Print response body verbatim                           |
| `--fields col1,col2` | Limit columns/JSON keys to the listed fields           |
| `--debug`            | Print redacted req/resp diagnostics to stderr          |

`NO_COLOR=1` disables ANSI colors; `FORCE_COLOR=1` forces them on.

## Library use

```ts
import { TrelloClient } from 'trello-rest-cli';

const client = new TrelloClient({
  credentials: {
    apiKey: process.env.TRELLO_API_KEY!,
    apiToken: process.env.TRELLO_API_TOKEN!,
  },
});

const boards = await client.members.getMembersIdBoards('me', {
  filter: 'open',
  fields: 'id,name,url',
});

// Or hit anything via the escape hatch:
const me = await client.request({ method: 'GET', path: '/members/me' });
```

Every resource is reachable as `client.<resource>.<method>` — see `src/sdk/generated/` after running `npm run generate`. Method names are derived from each operation's `operationId` in Atlassian's OpenAPI spec, so `GET /boards/{id}` becomes `client.boards.getBoardsId(id)`.

## Exit codes

| Code | Meaning                                       |
| ---- | --------------------------------------------- |
| `0`  | Success                                       |
| `1`  | User/CLI error (missing auth, bad args, IO)   |
| `2`  | Trello API error (4xx/5xx after retries)      |

## Development

```bash
npm install
npm run generate      # rebuild src/sdk/generated/* from spec/trello-openapi.json
npm run build         # tsc → dist/
npm test              # unit tests (mocked HTTP)
npm run test:e2e      # end-to-end against real Trello
npm run lint
```

End-to-end tests are gated by `~/.trello-cli-test.env`:

```
TRELLO_TEST_KEY=<api key>
TRELLO_TEST_TOKEN=<user token>
TRELLO_TEST_BOARD_ID=<short slug or full id of a sandbox board>
TRELLO_TEST_BOARD_FULL_ID=<24-char hex id of the same board>
```

If the file is missing, e2e is skipped.

## Project layout

```
src/sdk/        public TypeScript SDK + generated resource modules
src/cli/        commander program + commands
scripts/        OpenAPI → SDK code generator
spec/           frozen Trello OpenAPI 3 spec
.claude/        skills + slash commands for Claude Code in this repo
test/unit/      vitest unit tests
test/e2e/       vitest live-API tests, gated by env file
```

## License

MIT.
