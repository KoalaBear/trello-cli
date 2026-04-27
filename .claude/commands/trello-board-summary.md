---
description: Summarize a Trello board: lists, card counts per list, and recent activity.
---

You're summarizing a Trello board. The user gives you a board ID or board name.

If they gave a name, resolve the ID first: `trello board list --json | jq '.[] | select(.name == "...") | .id'`.

Run the following queries in parallel:

```bash
trello board get   <board-id> --fields name,desc,closed,url --json
trello board lists <board-id> --json
trello board cards <board-id> --json
trello api GET /boards/<board-id>/actions --json -q limit=10
```

From the responses, produce:

1. A one-line header: board name, URL, status (open/closed)
2. A list of lists (columns), each with its card count
3. The 5 most recent actions (created card, moved card, commented), with username + relative time
4. Anything notable: many cards in a single list, lots of overdue cards, etc.

Don't dump JSON into the response. Format it as readable markdown.
