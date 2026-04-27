// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class ListsResource {
  constructor(private http: HttpClient) {}

  /**
   * Get a List
   * Get information about a List
   * GET /lists/{id}
   * Known query params:
   *   - `fields` — `all` or a comma separated list of List field names.
   */
  getListsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/lists/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Actions for a List
   * Get the Actions on a List
   * GET /lists/{id}/actions
   * Known query params:
   *   - `filter` — A comma-separated list of [action types](https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/).
   */
  getListsIdActions(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/lists/{id}/actions", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Board a List is on
   * Get the board a list is on
   * GET /lists/{id}/board
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/#board-object)
   */
  getListsIdBoard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/lists/{id}/board", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Cards in a List
   * List the cards in a list
   * GET /lists/{id}/cards
   */
  getListsIdCards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/lists/{id}/cards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a new List
   * Create a new List on a Board
   * POST /lists
   * Known query params:
   *   - `name` (required) — Name for the list
   *   - `idBoard` (required) — The long ID of the board the list should be created on
   *   - `idListSource` — ID of the List to copy into the new List
   *   - `pos` — Position of the list. `top`, `bottom`, or a positive floating point number
   */
  postLists(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/lists",
      query: query as any,
      body,
    });
  }

  /**
   * Archive all Cards in List
   * Archive all cards in a list
   * POST /lists/{id}/archiveAllCards
   */
  postListsIdArchiveallcards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/lists/{id}/archiveAllCards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Move all Cards in List
   * Move all Cards in a List
   * POST /lists/{id}/moveAllCards
   * Known query params:
   *   - `idBoard` (required) — The ID of the board the cards should be moved to
   *   - `idList` (required) — The ID of the list that the cards should be moved to
   */
  postListsIdMoveallcards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/lists/{id}/moveAllCards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Move List to Board
   * Move a List to a different Board
   * PUT /lists/{id}/idBoard
   * Known query params:
   *   - `value` (required) — The ID of the board to move the list to
   */
  putIdIdboard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/lists/{id}/idBoard", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a List
   * Update the properties of a List
   * PUT /lists/{id}
   * Known query params:
   *   - `name` — New name for the list
   *   - `closed` — Whether the list should be closed (archived)
   *   - `idBoard` — ID of a board the list should be moved to
   *   - `pos` — New position for the list: `top`, `bottom`, or a positive floating point number
   *   - `subscribed` — Whether the active member is subscribed to this list
   */
  putListsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/lists/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Archive or unarchive a list
   * PUT /lists/{id}/closed
   * Known query params:
   *   - `value` — Set to true to close (archive) the list
   */
  putListsIdClosed(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/lists/{id}/closed", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a field on a List
   * Rename a list
   * PUT /lists/{id}/{field}
   * Known query params:
   *   - `value` — The new value for the field
   */
  putListsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/lists/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }
}
