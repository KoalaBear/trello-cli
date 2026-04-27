---
description: Search the user's Trello account for cards/boards/members by free-text query.
---

You're searching Trello for the user. The user's query goes positionally; everything else is flags.

```bash
trello search "their query" --types cards,boards --json
```

Decision tree for `--types`:
- User asked "find the card about X" → `--types cards`
- User asked "what board has X?" → `--types cards,boards`
- User asked "is anyone named X on my workspace?" → `--types members` (or use `trello search-members "X"`)
- Unsure → omit `--types` (defaults to `cards,boards`)

The result is a multi-bucket object: `{ cards: [...], boards: [...], members: [...], organizations: [...] }`. Each card has `id`, `name`, `idBoard`, `url`. Each board has `id`, `name`, `url`.

Format the answer for the user as a short list of names + URLs, not raw JSON.

If the search returns nothing, suggest they try `--partial` (matches partial words) or scope to a specific board with `--id-boards <id>`.
