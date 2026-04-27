// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class ChecklistsResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete a Checklist
   * Delete a checklist
   * DELETE /checklists/{id}
   */
  deleteChecklistsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/checklists/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete Checkitem from Checklist
   * Remove an item from a checklist
   * DELETE /checklists/{id}/checkItems/{idCheckItem}
   */
  deleteChecklistsIdCheckitemsIdcheckitem(id: string | number, idCheckItem: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/checklists/{id}/checkItems/{idCheckItem}", { "id": id, "idCheckItem": idCheckItem }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Checklist
   * GET /checklists/{id}
   * Known query params:
   *   - `cards` — Valid values: `all`, `closed`, `none`, `open`, `visible`. Cards is a nested resource. The additional query params available are documented at [Cards Nested Resource](/cloud/trello/guides
   *   - `checkItems` — The check items on the list to return. One of: `all`, `none`.
   *   - `checkItem_fields` — The fields on the checkItem to return if checkItems are being returned. `all` or a comma-separated list of: `name`, `nameData`, `pos`, `state`, `type`, `due`, `dueReminder`, `
   *   - `fields` — `all` or a comma-separated list of checklist [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getChecklistsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/checklists/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Board the Checklist is on
   * GET /checklists/{id}/board
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getChecklistsIdBoard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/checklists/{id}/board", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Card a Checklist is on
   * GET /checklists/{id}/cards
   */
  getChecklistsIdCards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/checklists/{id}/cards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Checkitems on a Checklist
   * GET /checklists/{id}/checkItems
   * Known query params:
   *   - `filter` — One of: `all`, `none`.
   *   - `fields` — One of: `all`, `name`, `nameData`, `pos`, `state`,`type`, `due`, `dueReminder`, `idMember`.
   */
  getChecklistsIdCheckitems(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/checklists/{id}/checkItems", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Checkitem on a Checklist
   * GET /checklists/{id}/checkItems/{idCheckItem}
   * Known query params:
   *   - `fields` — One of: `all`, `name`, `nameData`, `pos`, `state`, `type`, `due`, `dueReminder`, `idMember`,.
   */
  getChecklistsIdCheckitemsIdcheckitem(id: string | number, idCheckItem: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/checklists/{id}/checkItems/{idCheckItem}", { "id": id, "idCheckItem": idCheckItem }),
      query: query as any,
      body,
    });
  }

  /**
   * Get field on a Checklist
   * GET /checklists/{id}/{field}
   */
  getChecklistsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/checklists/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Checklist
   * POST /checklists
   * Known query params:
   *   - `idCard` (required) — The ID of the Card that the checklist should be added to.
   *   - `name` — The name of the checklist. Should be a string of length 1 to 16384.
   *   - `pos` — The position of the checklist on the card. One of: `top`, `bottom`, or a positive number.
   *   - `idChecklistSource` — The ID of a checklist to copy into the new checklist.
   */
  postChecklists(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/checklists",
      query: query as any,
      body,
    });
  }

  /**
   * Create Checkitem on Checklist
   * POST /checklists/{id}/checkItems
   * Known query params:
   *   - `name` (required) — The name of the new check item on the checklist. Should be a string of length 1 to 16384.
   *   - `pos` — The position of the check item in the checklist. One of: `top`, `bottom`, or a positive number.
   *   - `checked` — Determines whether the check item is already checked when created.
   *   - `due` — A due date for the checkitem
   *   - `dueReminder` — A dueReminder for the due date on the checkitem
   *   - `idMember` — An ID of a member resource.
   */
  postChecklistsIdCheckitems(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/checklists/{id}/checkItems", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update field on a Checklist
   * PUT /checklists/{id}/{field}
   * Known query params:
   *   - `value` (required) — The value to change the checklist name to. Should be a string of length 1 to 16384.
   */
  putChecklistsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/checklists/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Checklist
   * Update an existing checklist.
   * PUT /checklists/{id}
   * Known query params:
   *   - `name` — Name of the new checklist being created. Should be length of 1 to 16384.
   *   - `pos` — Determines the position of the checklist on the card. One of: `top`, `bottom`, or a positive number.
   */
  putCheclistsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/checklists/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }
}
