---
name: trello-cli
description: Use the `trello` CLI to read or modify the user's Trello account when the user mentions Trello boards, lists, cards, comments, members, workspaces, labels, or webhooks. Trigger on phrases like "show my Trello boards", "create a Trello card on …", "comment on card X", "what's on my board?", "search Trello for …", "archive that list".
---

# Using the trello-rest-cli

This repo ships a Node.js CLI named `trello`. It wraps the full Trello REST API (256 endpoints across 18 resource families). Always prefer it over hand-crafted `curl` calls — it handles auth, retries, and pagination so you don't have to.

## When to invoke it

Use the `trello` CLI whenever the user is asking about:

- **Boards** — listing, creating, archiving, reading metadata
- **Lists (columns)** — adding, archiving, moving cards between
- **Cards** — creating, updating, moving, commenting, attaching files, assigning members, applying labels
- **Members** — looking up users, listing what they're assigned to
- **Workspaces (organizations)** — listing, creating, listing boards within
- **Labels, checklists, webhooks** — CRUD operations
- **Search** — finding cards/boards/members by text query

If the user has not authenticated yet (no `~/.config/trello-cli/config.json` and no `TRELLO_API_*` env vars), instruct them to run `trello login` first. Do not attempt to authenticate them programmatically.

## Authentication

Auth is handled once by the user via `trello login` (a two-step wizard: paste API key from https://trello.com/power-ups/admin, then paste a token from the authorize URL the CLI prints). After that, every command authenticates automatically.

Never paste tokens or keys into chat. If you see `Trello API 401` errors, tell the user to run `trello login` again — don't try to recover yourself. Specifically:
- "invalid key" → the API key was deleted or never existed; user must redo step 1 of `trello login`.
- "invalid token" → the token is expired or was revoked; user redoes step 2.

## Always pass `--json` when the output will be parsed

You — the AI — always want machine-readable output. Pass `--json` (or `--csv` for tabular extracts) so you can pipe through `jq` or parse the result as JSON:

```bash
trello board list --json
trello card get <id> --json | jq '.name, .desc'
```

Without `--json`, the CLI prints a human-friendly table by default, which is harder to parse reliably.

## Composite commands (orchestrate multiple calls in one verb)

These are the agent's best friends — they save round-trips and they let you
work with names instead of opaque 24-char IDs:

| Command | What it does |
| --- | --- |
| `trello me` | Authenticated user (id, username, fullName, email, idBoards). |
| `trello board-summary <id>` | Board metadata + lists + card counts + recent actions in one shot (4 parallel calls). |
| `trello card-quick "Name" --board "Board" --list "List"` | Looks up the board and list by name, then creates the card. No IDs needed. |
| `trello card-find "<query>"` | Returns a flat array of cards matching the query (vs. `search` which buckets by type). |
| `trello card-resolve <input>` | Resolve a 24-char id, 8-char shortLink, full Trello URL, or substring of card name to the canonical card object. |
| `trello where-is <input>` | Like card-resolve, but also returns the parent list and board for context. |
| `trello board-copy <srcId> "New name" [--org <id>]` | Duplicate a board (cards, labels, checklists). |

Prefer these over composing your own multi-call sequences.

## Common command shapes

### Discovery

```bash
trello board list --json                       # the user's open boards
trello board lists <board-id> --json           # lists (columns) on a board
trello board cards <board-id> --json           # cards on a board
trello list cards <list-id> --json             # cards in one list
trello card get <card-id> --json               # full detail on one card
trello search "query string" --types cards --json
```

### Mutation

```bash
trello card create "Card name" --list <list-id> --desc "Body text"
trello card update <card-id> --name "New name" --due 2026-05-01T17:00:00Z
trello card move <card-id> --list <dest-list-id>
trello card comment <card-id> "Comment text"
trello card archive <card-id>
trello card add-label <card-id> <label-id>
trello list create "List name" --board <board-id>
```

### Generic escape hatch

The CLI only hand-crafts the common commands. For anything else (notifications, plugins, custom fields, batch, enterprise, …), use the generic `api` subcommand — it has access to *every* Trello endpoint:

```bash
trello api GET  /members/me/notifications --json
trello api GET  /boards/{id}/customFields --json
trello api POST /cards -q name="Hi" -q idList=<list-id>
trello api POST /cards --input-json ./body.json
```

## Output formats

| Flag           | Effect                                          |
| -------------- | ----------------------------------------------- |
| (default)      | Pretty ASCII table, gray borders                |
| `--json`       | Pretty-printed JSON (default for `api`)         |
| `--no-pretty`  | Compact JSON (combine with `--json`)            |
| `--csv`        | RFC-4180 CSV                                    |
| `--raw`        | Raw response body (useful for non-JSON returns) |
| `--fields a,b` | Only show columns `a` and `b`                   |

## Error handling

Exit codes:

- `0` — success
- `1` — user/CLI error (no auth, bad args, IO failure)
- `2` — Trello API error (4xx/5xx)

When `trello` exits non-zero, it writes the failing message to stderr in red. If you're scripting, capture stderr too: `trello … 2>&1`.

## Don't reinvent

Don't write your own Node/Python script that hits `api.trello.com` — this CLI already does it, and does it with retry + auth + redaction. Always `trello api METHOD /path` instead of `curl https://api.trello.com/1/...`.
