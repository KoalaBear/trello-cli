// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class NotificationsResource {
  constructor(private http: HttpClient) {}

  /**
   * Get a Notification
   * GET /notifications/{id}
   * Known query params:
   *   - `board` — Whether to include the board object
   *   - `board_fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `card` — Whether to include the card object
   *   - `card_fields` — `all` or a comma-separated list of card [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `display` — Whether to include the display object with the results
   *   - `entities` — Whether to include the entities object with the results
   *   - `fields` — `all` or a comma-separated list of notification [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `list` — Whether to include the list object
   *   - `member` — Whether to include the member object
   *   - `member_fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `memberCreator` — Whether to include the member object of the creator
   *   - `memberCreator_fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `organization` — Whether to include the organization object
   *   - `organization_fields` — `all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getNotificationsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Board a Notification is on
   * Get the board a notification is associated with
   * GET /notifications/{id}/board
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of board[fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getNotificationsIdBoard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}/board", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Card a Notification is on
   * Get the card a notification is associated with
   * GET /notifications/{id}/card
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of card [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getNotificationsIdCard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}/card", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a field of a Notification
   * Get a specific property of a notification
   * GET /notifications/{id}/{field}
   */
  getNotificationsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the List a Notification is on
   * Get the list a notification is associated with
   * GET /notifications/{id}/list
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of list [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getNotificationsIdList(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}/list", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Member who created the Notification
   * Get the member who created the notification
   * GET /notifications/{id}/memberCreator
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getNotificationsIdMembercreator(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}/memberCreator", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Notification's associated Organization
   * Get the organization a notification is associated with
   * GET /notifications/{id}/organization
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getNotificationsIdOrganization(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}/organization", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Member a Notification is about (not the creator)
   * Get the member (not the creator) a notification is about
   * GET /notifications/{id}/member
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  notificationsidmember(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/notifications/{id}/member", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Mark all Notifications as read
   * Mark all notifications as read
   * POST /notifications/all/read
   * Known query params:
   *   - `read` — Boolean to specify whether to mark as read or unread (defaults to `true`, marking as read)
   *   - `ids` — A comma-seperated list of IDs. Allows specifying an array of notification IDs to change the read state for. This will become useful as we add grouping of notifications to the UI, with a si
   */
  postNotificationsAllRead(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/notifications/all/read",
      query: query as any,
      body,
    });
  }

  /**
   * Update a Notification's read status
   * Update the read status of a notification
   * PUT /notifications/{id}
   * Known query params:
   *   - `unread` — Whether the notification should be marked as read or not
   */
  putNotificationsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/notifications/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update Notification's read status
   * PUT /notifications/{id}/unread
   * Known query params:
   *   - `value`
   */
  putNotificationsIdUnread(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/notifications/{id}/unread", { "id": id }),
      query: query as any,
      body,
    });
  }
}
