// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class ActionsResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete an Action
   * Delete a specific action. Only comment actions can be deleted.
   * DELETE /actions/{id}
   */
  deleteActionsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/actions/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete Action's Reaction
   * Deletes a reaction
   * DELETE /actions/{idAction}/reactions/{id}
   */
  deleteActionsIdactionReactionsId(idAction: string | number, id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/actions/{idAction}/reactions/{id}", { "idAction": idAction, "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get an Action
   * GET /actions/{id}
   * Known query params:
   *   - `display`
   *   - `entities`
   *   - `fields` — `all` or a comma-separated list of action [fields](/cloud/trello/guides/rest-api/object-definitions/#action-object)
   *   - `member`
   *   - `member_fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `memberCreator` — Whether to include the member object for the creator of the action
   *   - `memberCreator_fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getActionsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Action's Reactions
   * List reactions for an action
   * GET /actions/{idAction}/reactions
   * Known query params:
   *   - `member` — Whether to load the member as a nested resource. See [Members Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#members-nested-resource)
   *   - `emoji` — Whether to load the emoji as a nested resource.
   */
  getActionsIdactionReactions(idAction: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{idAction}/reactions", { "idAction": idAction }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Action's Reaction
   * Get information for a reaction
   * GET /actions/{idAction}/reactions/{id}
   * Known query params:
   *   - `member` — Whether to load the member as a nested resource. See [Members Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#members-nested-resource)
   *   - `emoji` — Whether to load the emoji as a nested resource.
   */
  getActionsIdactionReactionsId(idAction: string | number, id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{idAction}/reactions/{id}", { "idAction": idAction, "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * List Action's summary of Reactions
   * List a summary of all reactions for an action
   * GET /actions/{idAction}/reactionsSummary
   */
  getActionsIdactionReactionsummary(idAction: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{idAction}/reactionsSummary", { "idAction": idAction }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Board for an Action
   * GET /actions/{id}/board
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of board fields
   */
  getActionsIdBoard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}/board", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Card for an Action
   * Get the card for an action
   * GET /actions/{id}/card
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of card fields
   */
  getActionsIdCard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}/card", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a specific field on an Action
   * Get a specific property of an action
   * GET /actions/{id}/{field}
   */
  getActionsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the List for an Action
   * GET /actions/{id}/list
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of list fields
   */
  getActionsIdList(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}/list", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Member of an Action
   * Gets the member of an action (not the creator)
   * GET /actions/{id}/member
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of member fields
   */
  getActionsIdMember(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}/member", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Member Creator of an Action
   * Get the Member who created the Action
   * GET /actions/{id}/memberCreator
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of member fields
   */
  getActionsIdMembercreator(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}/memberCreator", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Organization of an Action
   * GET /actions/{id}/organization
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of organization fields
   */
  getActionsIdOrganization(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/actions/{id}/organization", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create Reaction for Action
   * Adds a new reaction to an action
   * POST /actions/{idAction}/reactions
   */
  postActionsIdactionReactions(idAction: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/actions/{idAction}/reactions", { "idAction": idAction }),
      query: query as any,
      body,
    });
  }

  /**
   * Update an Action
   * Update a specific Action. Only comment actions can be updated. Used to edit the content of a comment.
   * PUT /actions/{id}
   * Known query params:
   *   - `text` (required) — The new text for the comment
   */
  putActionsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/actions/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Comment Action
   * Update a comment action
   * PUT /actions/{id}/text
   * Known query params:
   *   - `value` (required) — The new text for the comment
   */
  putActionsIdText(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/actions/{id}/text", { "id": id }),
      query: query as any,
      body,
    });
  }
}
