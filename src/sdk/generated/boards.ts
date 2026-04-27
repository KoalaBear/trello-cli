// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class BoardsResource {
  constructor(private http: HttpClient) {}

  /**
   * Get Checklists on a Board
   * Get all of the checklists on a Board.
   * GET /boards/{id}/checklists
   */
  boardsIdChecklists(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/checklists", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove Member from Board
   * DELETE /boards/{id}/members/{idMember}
   */
  boardsidmembersidmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/boards/{id}/members/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a Board
   * Delete a board.
   * DELETE /boards/{id}
   */
  deleteBoardsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/boards/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Disable a Power-Up on a Board
   * Disable a Power-Up on a board
   * DELETE /boards/{id}/boardPlugins/{idPlugin}
   */
  deleteBoardsIdBoardplugins(id: string | number, idPlugin: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/boards/{id}/boardPlugins/{idPlugin}", { "id": id, "idPlugin": idPlugin }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Power-Ups on a Board
   * List the Power-Ups on a board
   * GET /boards/{id}/plugins
   * Known query params:
   *   - `filter` — One of: `enabled` or `available`
   */
  getBoardIdPlugins(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/plugins", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Board
   * Request a single board.
   * GET /boards/{id}
   * Known query params:
   *   - `actions` — This is a nested resource. Read more about actions as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `boardStars` — Valid values are one of: `mine` or `none`.
   *   - `cards` — This is a nested resource. Read more about cards as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `card_pluginData` — Use with the `cards` param to include card pluginData with the response
   *   - `checklists` — This is a nested resource. Read more about checklists as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `customFields` — This is a nested resource. Read more about custom fields as nested resources [here](#custom-fields-nested-resource).
   *   - `fields` — The fields of the board to be included in the response. Valid values: all or a comma-separated list of: closed, dateLastActivity, dateLastView, desc, descData, idMemberCreator, idOrgani
   *   - `labels` — This is a nested resource. Read more about labels as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `lists` — This is a nested resource. Read more about lists as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `members` — This is a nested resource. Read more about members as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `memberships` — This is a nested resource. Read more about memberships as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `pluginData` — Determines whether the pluginData for this board should be returned. Valid values: true or false.
   *   - `organization` — This is a nested resource. Read more about organizations as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `organization_pluginData` — Use with the `organization` param to include organization pluginData with the response
   *   - `myPrefs`
   *   - `tags` — Also known as collections, tags, refer to the collection(s) that a Board belongs to.
   */
  getBoardsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Actions of a Board
   * Get all of the actions of a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.
   * GET /boards/{boardId}/actions
   * Known query params:
   *   - `fields` — The fields to be returned for the Actions. [See Action fields here](/cloud/trello/guides/rest-api/object-definitions/#action-object).
   *   - `filter` — A comma-separated list of [action types](/cloud/trello/guides/rest-api/action-types/).
   *   - `format` — The format of the returned Actions. Either list or count.
   *   - `idModels` — A comma-separated list of idModels. Only actions related to these models will be returned.
   *   - `limit` — The limit of the number of responses, between 0 and 1000.
   *   - `member` — Whether to return the member object for each action.
   *   - `member_fields` — The fields of the [member](/cloud/trello/guides/rest-api/object-definitions/#member-object) to return.
   *   - `memberCreator` — Whether to return the memberCreator object for each action.
   *   - `memberCreator_fields` — The fields of the [member](/cloud/trello/guides/rest-api/object-definitions/#member-object) creator to return
   *   - `page` — The page of results for actions.
   *   - `reactions` — Whether to show reactions on comments or not.
   *   - `before` — A date string in the form of YYYY-MM-DDThh:mm:ssZ or a mongo object ID. Only objects created before this date will be returned.
   *   - `since` — A date string in the form of YYYY-MM-DDThh:mm:ssZ or a mongo object ID. Only objects created since this date will be returned.
   */
  getBoardsIdActions(boardId: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{boardId}/actions", { "boardId": boardId }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Enabled Power-Ups on Board
   * Get the enabled Power-Ups on a board
   * GET /boards/{id}/boardPlugins
   */
  getBoardsIdBoardplugins(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/boardPlugins", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get boardStars on a Board
   * GET /boards/{boardId}/boardStars
   * Known query params:
   *   - `filter` — Valid values: mine, none
   */
  getBoardsIdBoardstars(boardId: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{boardId}/boardStars", { "boardId": boardId }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Cards on a Board
   * Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.
   * GET /boards/{id}/cards
   */
  getBoardsIdCards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/cards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get filtered Cards on a Board
   * Get the Cards on a Board that match a given filter. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.
   * GET /boards/{id}/cards/{filter}
   */
  getBoardsIdCardsFilter(id: string | number, filter: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/cards/{filter}", { "id": id, "filter": filter }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Custom Fields for Board
   * Get the Custom Field Definitions that exist on a board.
   * GET /boards/{id}/customFields
   */
  getBoardsIdCustomfields(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/customFields", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a field on a Board
   * Get a single, specific field on a board
   * GET /boards/{id}/{field}
   */
  getBoardsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Labels on a Board
   * Get all of the Labels on a Board.
   * GET /boards/{id}/labels
   * Known query params:
   *   - `fields` — The fields to be returned for the Labels.
   *   - `limit` — The number of Labels to be returned.
   */
  getBoardsIdLabels(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/labels", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Lists on a Board
   * Get the Lists on a Board
   * GET /boards/{id}/lists
   * Known query params:
   *   - `cards` — Filter to apply to Cards.
   *   - `card_fields` — `all` or a comma-separated list of card [fields](/cloud/trello/guides/rest-api/object-definitions/#card-object)
   *   - `filter` — Filter to apply to Lists
   *   - `fields` — `all` or a comma-separated list of list [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getBoardsIdLists(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/lists", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get filtered Lists on a Board
   * GET /boards/{id}/lists/{filter}
   */
  getBoardsIdListsFilter(id: string | number, filter: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/lists/{filter}", { "id": id, "filter": filter }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Members of a Board
   * Get the Members for a board
   * GET /boards/{id}/members
   */
  getBoardsIdMembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/members", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Memberships of a Board
   * Get information about the memberships users have to the board.
   * GET /boards/{id}/memberships
   * Known query params:
   *   - `filter` — One of `admins`, `all`, `none`, `normal`
   *   - `activity` — Works for premium organizations only.
   *   - `orgMemberType` — Shows the type of member to the org the user is. For instance, an org admin will have a `orgMemberType` of `admin`.
   *   - `member` — Determines whether to include a [nested member object](/cloud/trello/guides/rest-api/nested-resources/).
   *   - `member_fields` — Fields to show if `member=true`. Valid values: [nested member resource fields](/cloud/trello/guides/rest-api/nested-resources/).
   */
  getBoardsIdMemberships(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/boards/{id}/memberships", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Board
   * Create a new board.
   * POST /boards/
   * Known query params:
   *   - `name` (required) — The new name for the board. 1 to 16384 characters long.
   *   - `defaultLabels` — Determines whether to use the default set of labels.
   *   - `defaultLists` — Determines whether to add the default set of lists to a board (To Do, Doing, Done). It is ignored if `idBoardSource` is provided.
   *   - `desc` — A new description for the board, 0 to 16384 characters long
   *   - `idOrganization` — The id or name of the Workspace the board should belong to.
   *   - `idBoardSource` — The id of a board to copy into the new board.
   *   - `keepFromSource` — To keep cards from the original board pass in the value `cards`
   *   - `powerUps` — The Power-Ups that should be enabled on the new board. One of: `all`, `calendar`, `cardAging`, `recap`, `voting`.
   *   - `prefs_permissionLevel` — The permissions level of the board. One of: `org`, `private`, `public`.
   *   - `prefs_voting` — Who can vote on this board. One of `disabled`, `members`, `observers`, `org`, `public`.
   *   - `prefs_comments` — Who can comment on cards on this board. One of: `disabled`, `members`, `observers`, `org`, `public`.
   *   - `prefs_invitations` — Determines what types of members can invite users to join. One of: `admins`, `members`.
   *   - `prefs_selfJoin` — Determines whether users can join the boards themselves or whether they have to be invited.
   *   - `prefs_cardCovers` — Determines whether card covers are enabled.
   *   - `prefs_background` — The id of a custom background or one of: `blue`, `orange`, `green`, `red`, `purple`, `pink`, `lime`, `sky`, `grey`.
   *   - `prefs_cardAging` — Determines the type of card aging that should take place on the board if card aging is enabled. One of: `pirate`, `regular`.
   */
  postBoards(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/boards/",
      query: query as any,
      body,
    });
  }

  /**
   * Enable a Power-Up on a Board
   * POST /boards/{id}/boardPlugins
   * Known query params:
   *   - `idPlugin` — The ID of the Power-Up to enable
   */
  postBoardsIdBoardplugins(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/boards/{id}/boardPlugins", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a calendarKey for a Board
   * Create a new board.
   * POST /boards/{id}/calendarKey/generate
   */
  postBoardsIdCalendarkeyGenerate(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/boards/{id}/calendarKey/generate", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a emailKey for a Board
   * POST /boards/{id}/emailKey/generate
   */
  postBoardsIdEmailkeyGenerate(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/boards/{id}/emailKey/generate", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Tag for a Board
   * POST /boards/{id}/idTags
   * Known query params:
   *   - `value` (required) — The id of a tag from the organization to which this board belongs.
   */
  postBoardsIdIdtags(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/boards/{id}/idTags", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Label on a Board
   * Create a new Label on a Board.
   * POST /boards/{id}/labels
   * Known query params:
   *   - `name` (required) — The name of the label to be created. 1 to 16384 characters long.
   *   - `color` (required) — Sets the color of the new label. Valid values are a label color or `null`.
   */
  postBoardsIdLabels(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/boards/{id}/labels", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a List on a Board
   * Create a new List on a Board.
   * POST /boards/{id}/lists
   * Known query params:
   *   - `name` (required) — The name of the list to be created. 1 to 16384 characters long.
   *   - `pos` — Determines the position of the list. Valid values: `top`, `bottom`, or a positive number.
   */
  postBoardsIdLists(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/boards/{id}/lists", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Mark Board as viewed
   * POST /boards/{id}/markedAsViewed
   */
  postBoardsIdMarkedasviewed(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/boards/{id}/markedAsViewed", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Board
   * Update an existing board by id
   * PUT /boards/{id}
   * Known query params:
   *   - `name` — The new name for the board. 1 to 16384 characters long.
   *   - `desc` — A new description for the board, 0 to 16384 characters long
   *   - `closed` — Whether the board is closed
   *   - `subscribed` — Whether the acting user is subscribed to the board
   *   - `idOrganization` — The id of the Workspace the board should be moved to
   *   - `prefs/permissionLevel` — One of: org, private, public
   *   - `prefs/selfJoin` — Whether Workspace members can join the board themselves
   *   - `prefs/cardCovers` — Whether card covers should be displayed on this board
   *   - `prefs/hideVotes` — Determines whether the Voting Power-Up should hide who voted on cards or not.
   *   - `prefs/invitations` — Who can invite people to this board. One of: admins, members
   *   - `prefs/voting` — Who can vote on this board. One of disabled, members, observers, org, public
   *   - `prefs/comments` — Who can comment on cards on this board. One of: disabled, members, observers, org, public
   *   - `prefs/background` — The id of a custom background or one of: blue, orange, green, red, purple, pink, lime, sky, grey
   *   - `prefs/cardAging` — One of: pirate, regular
   *   - `prefs/calendarFeedEnabled` — Determines whether the calendar feed is enabled or not.
   */
  putBoardsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Invite Member to Board via email
   * Invite a Member to a Board via their email address.
   * PUT /boards/{id}/members
   * Known query params:
   *   - `email` (required) — The email address of a user to add as a member of the board.
   *   - `type` — Valid values: admin, normal, observer. Determines what type of member the user being added should be of the board.
   */
  putBoardsIdMembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/members", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update Membership of Member on a Board
   * Update an existing board by id
   * PUT /boards/{id}/memberships/{idMembership}
   * Known query params:
   *   - `type` (required) — One of: admin, normal, observer. Determines the type of member that this membership will be to this board.
   *   - `member_fields` — Valid values: all, avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url, username
   */
  putBoardsIdMembershipsIdmembership(id: string | number, idMembership: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/memberships/{idMembership}", { "id": id, "idMembership": idMembership }),
      query: query as any,
      body,
    });
  }

  /**
   * Add a Member to a Board
   * Add a member to the board.
   * PUT /boards/{id}/members/{idMember}
   * Known query params:
   *   - `type` (required) — One of: admin, normal, observer. Determines the type of member this user will be on the board.
   *   - `allowBillableGuest` — Optional param that allows organization admins to add multi-board guests onto a board.
   */
  putBoardsIdMembersIdmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/members/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Update emailPosition Pref on a Board
   * PUT /boards/{id}/myPrefs/emailPosition
   * Known query params:
   *   - `value` (required) — Valid values: bottom, top. Determines the position of the email address.
   */
  putBoardsIdMyprefsEmailposition(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/myPrefs/emailPosition", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update idEmailList Pref on a Board
   * Change the default list that email-to-board cards are created in.
   * PUT /boards/{id}/myPrefs/idEmailList
   * Known query params:
   *   - `value` (required) — The id of an email list.
   */
  putBoardsIdMyprefsIdemaillist(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/myPrefs/idEmailList", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update showSidebar Pref on a Board
   * PUT /boards/{id}/myPrefs/showSidebar
   * Known query params:
   *   - `value` (required) — Determines whether to show the side bar.
   */
  putBoardsIdMyPrefsShowsidebar(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/myPrefs/showSidebar", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update showSidebarActivity Pref on a Board
   * PUT /boards/{id}/myPrefs/showSidebarActivity
   * Known query params:
   *   - `value` (required) — Determines whether to show sidebar activity.
   */
  putBoardsIdMyPrefsShowsidebaractivity(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/myPrefs/showSidebarActivity", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update showSidebarBoardActions Pref on a Board
   * PUT /boards/{id}/myPrefs/showSidebarBoardActions
   * Known query params:
   *   - `value` (required) — Determines whether to show the sidebar board actions.
   */
  putBoardsIdMyPrefsShowsidebarboardactions(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/myPrefs/showSidebarBoardActions", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update showSidebarMembers Pref on a Board
   * PUT /boards/{id}/myPrefs/showSidebarMembers
   * Known query params:
   *   - `value` (required) — Determines whether to show members of the board in the sidebar.
   */
  putBoardsIdMyPrefsShowsidebarmembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/boards/{id}/myPrefs/showSidebarMembers", { "id": id }),
      query: query as any,
      body,
    });
  }
}
