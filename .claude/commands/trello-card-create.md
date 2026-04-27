---
description: Create a Trello card on a list with name, description, and optional due date.
---

You are creating a Trello card via the `trello` CLI.

Required arguments from the user:
- Card name (positional)
- List ID or list name (so the card has a home)

Optional:
- Description (markdown)
- Due date (ISO 8601 — convert if needed)
- Label name(s)
- Member username(s)

If the user has only given you the list *name* and not the *ID*, first run `trello board lists <board-id> --json | jq '.[] | select(.name == "List Name") | .id'` to look up the ID. If you don't know the board either, run `trello board list --json` and ask the user which board they meant.

After creating, print the new card's URL so the user can click into it:

```bash
trello card create "Card title" --list <list-id> --desc "..." --json | jq -r '.url'
```

If creation fails with 401, tell the user to run `trello login` — don't try to recover yourself.
