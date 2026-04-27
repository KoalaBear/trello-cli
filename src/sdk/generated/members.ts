// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class MembersResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete a Member's custom Board background
   * Delete a board background
   * DELETE /members/{id}/boardBackgrounds/{idBackground}
   */
  deleteMembersIdBoardbackgroundsIdbackground(id: string | number, idBackground: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/members/{id}/boardBackgrounds/{idBackground}", { "id": id, "idBackground": idBackground }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete Star for Board
   * Unstar a board
   * DELETE /members/{id}/boardStars/{idStar}
   */
  deleteMembersIdBoardstarsIdstar(id: string | number, idStar: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/members/{id}/boardStars/{idStar}", { "id": id, "idStar": idStar }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete custom Board Background of Member
   * Delete a specific custom board background
   * DELETE /members/{id}/customBoardBackgrounds/{idBackground}
   */
  deleteMembersIdCustomboardbackgroundsIdbackground(id: string | number, idBackground: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/members/{id}/customBoardBackgrounds/{idBackground}", { "id": id, "idBackground": idBackground }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a Member's custom Sticker
   * DELETE /members/{id}/customStickers/{idSticker}
   */
  deleteMembersIdCustomstickersIdsticker(id: string | number, idSticker: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/members/{id}/customStickers/{idSticker}", { "id": id, "idSticker": idSticker }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a saved search
   * DELETE /members/{id}/savedSearches/{idSearch}
   */
  deleteMembersIdSavedsearchesIdsearch(id: string | number, idSearch: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/members/{id}/savedSearches/{idSearch}", { "id": id, "idSearch": idSearch }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member
   * Get a member
   * GET /members/{id}
   * Known query params:
   *   - `actions` — See the [Actions Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#actions-nested-resource)
   *   - `boards` — See the [Boards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#boards-nested-resource)
   *   - `boardBackgrounds` — One of: `all`, `custom`, `default`, `none`, `premium`
   *   - `boardsInvited` — `all` or a comma-separated list of: closed, members, open, organization, pinned, public, starred, unpinned
   *   - `boardsInvited_fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `boardStars` — Whether to return the boardStars or not
   *   - `cards` — See the [Cards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#cards-nested-resource) for additional options
   *   - `customBoardBackgrounds` — `all` or `none`
   *   - `customEmoji` — `all` or `none`
   *   - `customStickers` — `all` or `none`
   *   - `fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `notifications` — See the [Notifications Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#notifications-nested-resource)
   *   - `organizations` — One of: `all`, `members`, `none`, `public`
   *   - `organization_fields` — `all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `organization_paid_account` — Whether or not to include paid account information in the returned workspace object
   *   - `organizationsInvited` — One of: `all`, `members`, `none`, `public`
   *   - `organizationsInvited_fields` — `all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `paid_account` — Whether or not to include paid account information in the returned member object
   *   - `savedSearches`
   *   - `tokens` — `all` or `none`
   */
  getMembersId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member's Actions
   * List the actions for a member
   * GET /members/{id}/actions
   * Known query params:
   *   - `filter` — A comma-separated list of [action types](https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/).
   */
  getMembersIdActions(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/actions", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Member's custom Board backgrounds
   * Get a member's custom board backgrounds
   * GET /members/{id}/boardBackgrounds
   * Known query params:
   *   - `filter` — One of: `all`, `custom`, `default`, `none`, `premium`
   */
  getMembersIdBoardbackgrounds(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/boardBackgrounds", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a boardBackground of a Member
   * Get a member's board background
   * GET /members/{id}/boardBackgrounds/{idBackground}
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of: `brightness`, `fullSizeUrl`, `scaled`, `tile`
   */
  getMembersIdBoardbackgroundsIdbackground(id: string | number, idBackground: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/boardBackgrounds/{idBackground}", { "id": id, "idBackground": idBackground }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Boards that Member belongs to
   * Lists the boards that the user is a member of.
   * GET /members/{id}/boards
   * Known query params:
   *   - `filter` — `all` or a comma-separated list of: `closed`, `members`, `open`, `organization`, `public`, `starred`
   *   - `fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `lists` — Which lists to include with the boards. One of: `all`, `closed`, `none`, `open`
   *   - `organization` — Whether to include the Organization object with the Boards
   *   - `organization_fields` — `all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getMembersIdBoards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/boards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Boards the Member has been invited to
   * Get the boards the member has been invited to
   * GET /members/{id}/boardsInvited
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getMembersIdBoardsinvited(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/boardsInvited", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member's boardStars
   * List a member's board stars
   * GET /members/{id}/boardStars
   */
  getMembersIdBoardstars(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/boardStars", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a boardStar of Member
   * Get a specific boardStar
   * GET /members/{id}/boardStars/{idStar}
   */
  getMembersIdBoardstarsIdstar(id: string | number, idStar: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/boardStars/{idStar}", { "id": id, "idStar": idStar }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Cards the Member is on
   * Gets the cards a member is on
   * GET /members/{id}/cards
   * Known query params:
   *   - `filter` — One of: `all`, `closed`, `complete`, `incomplete`, `none`, `open`, `visible`
   */
  getMembersIdCards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/cards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member's custom Board Backgrounds
   * Get a member's custom board backgrounds
   * GET /members/{id}/customBoardBackgrounds
   */
  getMembersIdCustomboardbackgrounds(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/customBoardBackgrounds", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get custom Board Background of Member
   * Get a specific custom board background
   * GET /members/{id}/customBoardBackgrounds/{idBackground}
   */
  getMembersIdCustomboardbackgroundsIdbackground(id: string | number, idBackground: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/customBoardBackgrounds/{idBackground}", { "id": id, "idBackground": idBackground }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member's customEmojis
   * Get a Member's uploaded custom Emojis
   * GET /members/{id}/customEmoji
   */
  getMembersIdCustomemoji(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/customEmoji", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Member's custom Stickers
   * Get a Member's uploaded stickers
   * GET /members/{id}/customStickers
   */
  getMembersIdCustomstickers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/customStickers", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member's custom Sticker
   * GET /members/{id}/customStickers/{idSticker}
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of `scaled`, `url`
   */
  getMembersIdCustomstickersIdsticker(id: string | number, idSticker: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/customStickers/{idSticker}", { "id": id, "idSticker": idSticker }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a field on a Member
   * Get a particular property of a member
   * GET /members/{id}/{field}
   */
  getMembersIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member's notification channel settings
   * Get a member's notification channel settings
   * GET /members/{id}/notificationsChannelSettings
   */
  getMembersIdNotificationChannelSettings(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/notificationsChannelSettings", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get blocked notification keys of Member on this channel
   * Get blocked notification keys of Member on a specific channel
   * GET /members/{id}/notificationsChannelSettings/{channel}
   */
  getMembersIdNotificationChannelSettingsChannel(id: string | number, channel: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/notificationsChannelSettings/{channel}", { "id": id, "channel": channel }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Member's Notifications
   * Get a member's notifications
   * GET /members/{id}/notifications
   * Known query params:
   *   - `entities`
   *   - `display`
   *   - `filter`
   *   - `read_filter` — One of: `all`, `read`, `unread`
   *   - `fields` — `all` or a comma-separated list of notification [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `limit` — Max 1000
   *   - `page` — Max 100
   *   - `before` — A notification ID
   *   - `since` — A notification ID
   *   - `memberCreator`
   *   - `memberCreator_fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getMembersIdNotifications(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/notifications", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Member's Organizations
   * Get a member's Workspaces
   * GET /members/{id}/organizations
   * Known query params:
   *   - `filter` — One of: `all`, `members`, `none`, `public` (Note: `members` filters to only private Workspaces)
   *   - `fields` — `all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `paid_account` — Whether or not to include paid account information in the returned workspace object
   */
  getMembersIdOrganizations(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/organizations", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Organizations a Member has been invited to
   * Get a member's Workspaces they have been invited to
   * GET /members/{id}/organizationsInvited
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getMembersIdOrganizationsinvited(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/organizationsInvited", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Member's saved searched
   * List the saved searches of a Member
   * GET /members/{id}/savedSearches
   */
  getMembersIdSavedsearches(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/savedSearches", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a saved search
   * GET /members/{id}/savedSearches/{idSearch}
   */
  getMembersIdSavedsearchesIdsearch(id: string | number, idSearch: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/savedSearches/{idSearch}", { "id": id, "idSearch": idSearch }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Member's Tokens
   * List a members app tokens
   * GET /members/{id}/tokens
   * Known query params:
   *   - `webhooks` — Whether to include webhooks
   */
  getMembersIdTokens(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/tokens", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create Avatar for Member
   * Create a new avatar for a member
   * POST /members/{id}/avatar
   * Known query params:
   *   - `file` (required)
   */
  membersidavatar(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/avatar", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a new custom Board Background
   * Upload a new custom board background
   * POST /members/{id}/customBoardBackgrounds
   * Known query params:
   *   - `file` (required)
   */
  membersidcustomboardbackgrounds1(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/customBoardBackgrounds", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member's custom Emoji
   * GET /members/{id}/customEmoji/{idEmoji}
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of `name`, `url`
   */
  membersidcustomemojiidemoji(id: string | number, idEmoji: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/members/{id}/customEmoji/{idEmoji}", { "id": id, "idEmoji": idEmoji }),
      query: query as any,
      body,
    });
  }

  /**
   * Upload new boardBackground for Member
   * Upload a new boardBackground
   * POST /members/{id}/boardBackgrounds
   * Known query params:
   *   - `file` (required)
   */
  postMembersIdBoardbackgrounds1(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/boardBackgrounds", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create Star for Board
   * Star a new board on behalf of a Member
   * POST /members/{id}/boardStars
   * Known query params:
   *   - `idBoard` (required) — The ID of the board to star
   *   - `pos` (required) — The position of the newly starred board. `top`, `bottom`, or a positive float.
   */
  postMembersIdBoardstars(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/boardStars", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create custom Emoji for Member
   * Create a new custom Emoji
   * POST /members/{id}/customEmoji
   * Known query params:
   *   - `file` (required)
   *   - `name` (required) — Name for the emoji. 2 - 64 characters
   */
  postMembersIdCustomemoji(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/customEmoji", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create custom Sticker for Member
   * Upload a new custom sticker
   * POST /members/{id}/customStickers
   * Known query params:
   *   - `file` (required)
   */
  postMembersIdCustomstickers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/customStickers", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Dismiss a message for Member
   * Dismiss a message
   * POST /members/{id}/oneTimeMessagesDismissed
   * Known query params:
   *   - `value` (required) — The message to dismiss
   */
  postMembersIdOnetimemessagesdismissed(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/oneTimeMessagesDismissed", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create saved Search for Member
   * Create a saved search
   * POST /members/{id}/savedSearches
   * Known query params:
   *   - `name` (required) — The name for the saved search
   *   - `query` (required) — The search query
   *   - `pos` (required) — The position of the saved search. `top`, `bottom`, or a positive float.
   */
  postMembersIdSavedsearches(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/members/{id}/savedSearches", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Member
   * PUT /members/{id}
   * Known query params:
   *   - `fullName` — New name for the member. Cannot begin or end with a space.
   *   - `initials` — New initials for the member. 1-4 characters long.
   *   - `username` — New username for the member. At least 3 characters long, only lowercase letters, underscores, and numbers. Must be unique.
   *   - `bio`
   *   - `avatarSource` — One of: `gravatar`, `none`, `upload`
   *   - `prefs/colorBlind`
   *   - `prefs/locale`
   *   - `prefs/minutesBetweenSummaries` — `-1` for disabled, `1`, or `60`
   */
  putMembersId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Member's custom Board background
   * Update a board background
   * PUT /members/{id}/boardBackgrounds/{idBackground}
   * Known query params:
   *   - `brightness` — One of: `dark`, `light`, `unknown`
   *   - `tile` — Whether the background should be tiled
   */
  putMembersIdBoardbackgroundsIdbackground(id: string | number, idBackground: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}/boardBackgrounds/{idBackground}", { "id": id, "idBackground": idBackground }),
      query: query as any,
      body,
    });
  }

  /**
   * Update the position of a boardStar of Member
   * Update the position of a starred board
   * PUT /members/{id}/boardStars/{idStar}
   * Known query params:
   *   - `pos` — New position for the starred board. `top`, `bottom`, or a positive float.
   */
  putMembersIdBoardstarsIdstar(id: string | number, idStar: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}/boardStars/{idStar}", { "id": id, "idStar": idStar }),
      query: query as any,
      body,
    });
  }

  /**
   * Update custom Board Background of Member
   * Update a specific custom board background
   * PUT /members/{id}/customBoardBackgrounds/{idBackground}
   * Known query params:
   *   - `brightness` — One of: `dark`, `light`, `unknown`
   *   - `tile` — Whether to tile the background
   */
  putMembersIdCustomboardbackgroundsIdbackground(id: string | number, idBackground: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}/customBoardBackgrounds/{idBackground}", { "id": id, "idBackground": idBackground }),
      query: query as any,
      body,
    });
  }

  /**
   * Update blocked notification keys of Member on a channel
   * Update blocked notification keys of Member on a specific channel
   * PUT /members/{id}/notificationsChannelSettings
   */
  putMembersIdNotificationChannelSettingsChannelBlockedKeys(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}/notificationsChannelSettings", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update blocked notification keys of Member on a channel
   * Update blocked notification keys of Member on a specific channel
   * PUT /members/{id}/notificationsChannelSettings/{channel}
   */
  putMembersIdNotificationChannelSettingsChannelBlockedKeys2(id: string | number, channel: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}/notificationsChannelSettings/{channel}", { "id": id, "channel": channel }),
      query: query as any,
      body,
    });
  }

  /**
   * Update blocked notification keys of Member on a channel
   * Update blocked notification keys of Member on a specific channel
   * PUT /members/{id}/notificationsChannelSettings/{channel}/{blockedKeys}
   */
  putMembersIdNotificationChannelSettingsChannelBlockedKeys3(id: string | number, channel: string | number, blockedKeys: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}/notificationsChannelSettings/{channel}/{blockedKeys}", { "id": id, "channel": channel, "blockedKeys": blockedKeys }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a saved search
   * PUT /members/{id}/savedSearches/{idSearch}
   * Known query params:
   *   - `name` — The new name for the saved search
   *   - `query` — The new search query
   *   - `pos` — New position for saves search. `top`, `bottom`, or a positive float.
   */
  putMembersIdSavedsearchesIdsearch(id: string | number, idSearch: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/members/{id}/savedSearches/{idSearch}", { "id": id, "idSearch": idSearch }),
      query: query as any,
      body,
    });
  }
}
