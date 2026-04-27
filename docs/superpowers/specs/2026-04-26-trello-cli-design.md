# trello-rest-cli — Design Spec

**Date:** 2026-04-26
**Status:** Approved (decisions locked by user)

## Goal

Cross-platform Node.js CLI + library for the full Trello REST API. Distributable via `npm i -g trello-rest-cli`. Binary is `trello`. UX inspired by ZenoxZX/trello-cli (.NET); this is a clean-room reimplementation in TypeScript.

## Locked Decisions

| Decision | Choice |
| --- | --- |
| Package name (npm) | `trello-rest-cli` |
| Binary name | `trello` |
| Language | TypeScript, ESM, Node ≥ 20 LTS |
| HTTP | native `fetch` (Node 20+); zero HTTP deps |
| CLI framework | `commander` |
| Tables | `cli-table3`; colors `picocolors` |
| Test framework | `vitest` |
| API spec source | Atlassian official OpenAPI 3.0 (`https://developer.atlassian.com/cloud/trello/swagger.v3.json`) |
| API surface | Full SDK + ~40 curated CLI commands + `trello api` escape hatch |
| Auth | User brings own key + token (no bundled key — switched away from bundled-key model on 2026-04-27 after the bundled key was deleted on Trello's side, breaking the CLI for everyone) |
| Token storage | `$XDG_CONFIG_HOME/trello-cli/config.json`, chmod 600 |
| Env var override | `TRELLO_API_KEY`, `TRELLO_API_TOKEN` |
| Login UX | `trello login` — print authorize URL, prompt for token paste, validate via `/members/me` |
| Output | Pretty tables default, `--json` / `--csv` / `--fields col1,col2` |
| Pagination | `--limit` / `--since` / `--before` flags; no auto-paginate |
| Retry | 429 (Retry-After) + 5xx with exponential backoff, max 3 attempts |
| Debug | `--debug` flag dumps redacted req/resp |
| Color | Respects `NO_COLOR` |
| Exit codes | 0 success, 1 user error, 2 API error |
| TUI | Not in v1 (commands-only) |
| Telemetry / update notifier | None |
| CI | GitHub Actions, Node 20 + 22, lint + unit only |
| E2E gating | `~/.trello-cli-test.env` env file with `TRELLO_TEST_*` vars; skip if absent |
| Claude Code integration | `.claude/` directory with skill + slash commands |

## Architecture

```
trello-rest-cli/
├── package.json
├── tsconfig.json
├── README.md
├── .github/workflows/ci.yml
├── .claude/
│   ├── skills/trello-cli.md         # Claude skill teaching when/how to use the CLI
│   └── commands/                    # Slash commands (markdown)
├── docs/
│   └── superpowers/specs/           # this file
├── spec/
│   └── trello-openapi.json          # frozen copy of Atlassian's spec
├── scripts/
│   └── generate-sdk.ts              # OpenAPI → TS SDK code generator
├── src/
│   ├── sdk/
│   │   ├── index.ts                 # public exports: TrelloClient, types, errors
│   │   ├── client.ts                # TrelloClient class composing resource modules
│   │   ├── http.ts                  # fetch wrapper, retry, auth, debug
│   │   ├── errors.ts                # TrelloApiError + subtypes
│   │   ├── auth.ts                  # credential resolution (env > file > none)
│   │   └── generated/               # produced by scripts/generate-sdk.ts
│   │       ├── types.ts             # shared type aliases
│   │       ├── boards.ts
│   │       ├── cards.ts
│   │       ├── lists.ts
│   │       ├── members.ts
│   │       ├── organizations.ts
│   │       ├── enterprises.ts
│   │       ├── actions.ts
│   │       ├── notifications.ts
│   │       ├── checklists.ts
│   │       ├── tokens.ts
│   │       ├── customFields.ts
│   │       ├── plugins.ts
│   │       ├── labels.ts
│   │       ├── webhooks.ts
│   │       ├── search.ts
│   │       ├── applications.ts
│   │       ├── batch.ts
│   │       └── emoji.ts
│   ├── cli/
│   │   ├── bin.ts                   # `#!/usr/bin/env node` shim → main()
│   │   ├── main.ts                  # commander program assembly
│   │   ├── config.ts                # config file IO
│   │   ├── output.ts                # table/json/csv renderers
│   │   ├── globals.ts               # global flag handling, --debug, NO_COLOR
│   │   ├── client-factory.ts        # build TrelloClient from resolved auth
│   │   └── commands/
│   │       ├── login.ts
│   │       ├── logout.ts
│   │       ├── config.ts
│   │       ├── api.ts               # generic escape hatch
│   │       ├── board.ts
│   │       ├── list.ts
│   │       ├── card.ts
│   │       ├── member.ts
│   │       ├── organization.ts
│   │       ├── label.ts
│   │       ├── webhook.ts
│   │       └── search.ts
│   └── shared/
│       └── version.ts
├── test/
│   ├── unit/
│   │   ├── http.test.ts
│   │   ├── auth.test.ts
│   │   ├── errors.test.ts
│   │   ├── output.test.ts
│   │   ├── config.test.ts
│   │   └── generated-shapes.test.ts # spot-check a few generated methods
│   └── e2e/
│       └── live.test.ts             # gated by env file
└── dist/                            # gitignored, npm-published
```

## Data Flow

1. User runs `trello card create --board <id> --list <id> --name "..."`.
2. `bin.ts` boots commander program from `main.ts`.
3. Global flags (`--debug`, `--json`, etc.) set process state.
4. Command callback resolves credentials (env > config file). Errors → exit 1 with hint to run `trello login`.
5. `client-factory.ts` returns a `TrelloClient(http)` with key+token bound.
6. Command calls `client.cards.create({...})` → generated SDK method → `http.request('POST', '/cards', { query, body })`.
7. `http.ts` injects auth as query params, applies retry, parses JSON, throws `TrelloApiError` on non-2xx.
8. Result returned to command; `output.ts` renders per `--json`/`--csv`/default-table.
9. Process exits with appropriate code.

## SDK Generation Strategy

- Input: `spec/trello-openapi.json` (256 operations across 18 resource groupings by first path segment).
- For each operation:
  - Method name = camelCased operationId (e.g. `get-boards-id-cards` → `getBoardCards`).
  - Path params extracted from `parameters[].in === 'path'`.
  - Query params extracted from `parameters[].in === 'query'`.
  - Request body schema preserved as `unknown` for now (most Trello endpoints take params via query, not body).
  - Response is `unknown` — typed shape rare in spec; users can cast.
- Output: one TS module per first-path-segment grouping, exporting an `XxxResource` class taking an `HttpClient`.
- `TrelloClient` instantiates one of each resource and exposes them as fields: `client.boards.getBoard(id)`, `client.cards.createCard({...})`.

## Auth Flow

```
trello login
  ↓
prints authorize URL with bundled key prefilled
prompts user to paste returned token (hidden input)
calls GET /members/me?key=...&token=... to validate
  ↓
on success: writes ~/.config/trello-cli/config.json {apiKey, apiToken}, chmod 600
on failure: explains, exits 1
```

`trello logout` deletes the config file.
`trello config show` prints redacted contents.
`trello config set <key> <value>` mutates config.

## Error Handling

- `TrelloApiError(status, body, message)` — thrown by `http.ts` on non-2xx.
- CLI wraps top-level command in try/catch. `TrelloApiError` → exit 2 with red error line. Other errors → exit 1.
- `--debug` prints stack + req/resp dumps with token redacted.
- 401/403 → friendly suggestion: "Run `trello login`."

## Testing

- **Unit (vitest, mocks):** http retry, auth injection, error mapping, config IO, output renderers, command parsing, generated method shapes (spot-check 5 methods).
- **E2E (vitest, real Trello, gated):** loads `~/.trello-cli-test.env`. Skips if vars absent. Creates list + cards on sandbox board, exercises CRUD, cleans up. Idempotent.
- CI runs lint + unit only. E2E run locally / on demand.

## Claude Code Integration

`.claude/` directory shipped with the repo (so it's available when someone clones / installs):

- `skills/trello-cli.md` — skill teaching Claude when to invoke the CLI (search Trello, manage cards, etc.) and how (auth, common commands, --json output for parsing).
- `commands/trello-card-create.md`, `commands/trello-search.md`, etc. — a few slash commands that wrap the CLI for fast use.

## Out of Scope (v1)

- TUI / interactive menu mode
- Shell completions
- OAuth 1.0a signed-callback flow
- Trello "Power-Up" SDK
- Webhook server (only `webhook` CRUD endpoints)
