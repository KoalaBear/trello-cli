// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class CardsResource {
  constructor(private http: HttpClient) {}

  /**
   * Add Member vote to Card
   * Vote on the card for a given member.
   * POST /cards/{id}/membersVoted
   * Known query params:
   *   - `value` (required) — The ID of the member to vote 'yes' on the card
   */
  cardsidmembersvoted1(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/membersVoted", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a Card
   * DELETE /cards/{id}
   */
  deleteCardsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a comment on a Card
   * Delete a comment
   * DELETE /cards/{id}/actions/{idAction}/comments
   */
  deleteCardsIdActionsIdComments(id: string | number, idAction: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/actions/{idAction}/comments", { "id": id, "idAction": idAction }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete checkItem on a Card
   * Delete a checklist item
   * DELETE /cards/{id}/checkItem/{idCheckItem}
   */
  deleteCardsIdCheckitemIdcheckitem(id: string | number, idCheckItem: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/checkItem/{idCheckItem}", { "id": id, "idCheckItem": idCheckItem }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a Checklist on a Card
   * Delete a checklist from a card
   * DELETE /cards/{id}/checklists/{idChecklist}
   */
  deleteCardsIdChecklistsIdchecklist(id: string | number, idChecklist: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/checklists/{idChecklist}", { "id": id, "idChecklist": idChecklist }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove a Label from a Card
   * Remove a label from a card
   * DELETE /cards/{id}/idLabels/{idLabel}
   */
  deleteCardsIdIdlabelsIdlabel(id: string | number, idLabel: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/idLabels/{idLabel}", { "id": id, "idLabel": idLabel }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove a Member's Vote on a Card
   * Remove a member's vote from a card
   * DELETE /cards/{id}/membersVoted/{idMember}
   */
  deleteCardsIdMembersvotedIdmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/membersVoted/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a Sticker on a Card
   * Remove a sticker from the card
   * DELETE /cards/{id}/stickers/{idSticker}
   */
  deleteCardsIdStickersIdsticker(id: string | number, idSticker: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/stickers/{idSticker}", { "id": id, "idSticker": idSticker }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete an Attachment on a Card
   * Delete an Attachment
   * DELETE /cards/{id}/attachments/{idAttachment}
   */
  deletedCardsIdAttachmentsIdattachment(id: string | number, idAttachment: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/attachments/{idAttachment}", { "id": id, "idAttachment": idAttachment }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove a Member from a Card
   * Remove a member from a card
   * DELETE /cards/{id}/idMembers/{idMember}
   */
  deleteIdIdmembersIdmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/cards/{id}/idMembers/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Card
   * Get a card by its ID
   * GET /cards/{id}
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `badges, checkItemStates, closed, dateLastActivity, desc, descData, due, st
   *   - `actions` — See the [Actions Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#actions-nested-resource)
   *   - `attachments` — `true`, `false`, or `cover`
   *   - `attachment_fields` — `all` or a comma-separated list of attachment [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `members` — Whether to return member objects for members on the card
   *   - `member_fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `avatarHash, fullName, initials, username`
   *   - `membersVoted` — Whether to return member objects for members who voted on the card
   *   - `memberVoted_fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `avatarHash, fullName, initials, username`
   *   - `checkItemStates`
   *   - `checklists` — Whether to return the checklists on the card. `all` or `none`
   *   - `checklist_fields` — `all` or a comma-separated list of `idBoard,idCard,name,pos`
   *   - `board` — Whether to return the board object the card is on
   *   - `board_fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/#board-object). **Defaults**: `name, desc, descData, closed, idOrganization, pin
   *   - `list` — See the [Lists Nested Resource](/cloud/trello/guides/rest-api/nested-resources/)
   *   - `pluginData` — Whether to include pluginData on the card with the response
   *   - `stickers` — Whether to include sticker models with the response
   *   - `sticker_fields` — `all` or a comma-separated list of sticker [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `customFieldItems` — Whether to include the customFieldItems
   */
  getCardsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Actions on a Card
   * List the Actions on a Card. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.
   * GET /cards/{id}/actions
   * Known query params:
   *   - `filter` — A comma-separated list of [action types](https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/).
   *   - `page` — The page of results for actions. Each page of results has 50 actions.
   */
  getCardsIdActions(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/actions", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Attachments on a Card
   * List the attachments on a card
   * GET /cards/{id}/attachments
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of attachment [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `filter` — Use `cover` to restrict to just the cover attachment
   */
  getCardsIdAttachments(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/attachments", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get an Attachment on a Card
   * Get a specific Attachment on a Card.
   * GET /cards/{id}/attachments/{idAttachment}
   * Known query params:
   *   - `fields` — The Attachment fields to be included in the response.
   */
  getCardsIdAttachmentsIdattachment(id: string | number, idAttachment: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/attachments/{idAttachment}", { "id": id, "idAttachment": idAttachment }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Board the Card is on
   * Get the board a card is on
   * GET /cards/{id}/board
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/#board-object)
   */
  getCardsIdBoard(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/board", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get checkItem on a Card
   * Get a specific checkItem on a card
   * GET /cards/{id}/checkItem/{idCheckItem}
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of `name,nameData,pos,state,type,due,dueReminder,idMember`
   */
  getCardsIdCheckitemIdcheckitem(id: string | number, idCheckItem: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/checkItem/{idCheckItem}", { "id": id, "idCheckItem": idCheckItem }),
      query: query as any,
      body,
    });
  }

  /**
   * Get checkItems on a Card
   * Get the completed checklist items on a card
   * GET /cards/{id}/checkItemStates
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of: `idCheckItem`, `state`
   */
  getCardsIdCheckitemstates(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/checkItemStates", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Checklists on a Card
   * Get the checklists on a card
   * GET /cards/{id}/checklists
   * Known query params:
   *   - `checkItems` — `all` or `none`
   *   - `checkItem_fields` — `all` or a comma-separated list of: `name,nameData,pos,state,type,due,dueReminder,idMember`
   *   - `filter` — `all` or `none`
   *   - `fields` — `all` or a comma-separated list of: `idBoard,idCard,name,pos`
   */
  getCardsIdChecklists(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/checklists", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Custom Field Items for a Card
   * Get the custom field items for a card.
   * GET /cards/{id}/customFieldItems
   */
  getCardsIdCustomfielditems(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/customFieldItems", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a field on a Card
   * Get a specific property of a card
   * GET /cards/{id}/{field}
   */
  getCardsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the List of a Card
   * Get the list a card is in
   * GET /cards/{id}/list
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of list [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getCardsIdList(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/list", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Members of a Card
   * Get the members on a card
   * GET /cards/{id}/members
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getCardsIdMembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/members", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Members who have voted on a Card
   * Get the members who have voted on a card
   * GET /cards/{id}/membersVoted
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getCardsIdMembersvoted(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/membersVoted", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get pluginData on a Card
   * Get any shared pluginData on a card.
   * GET /cards/{id}/pluginData
   */
  getCardsIdPlugindata(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/pluginData", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Stickers on a Card
   * Get the stickers on a card
   * GET /cards/{id}/stickers
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of sticker [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getCardsIdStickers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/stickers", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Sticker on a Card
   * Get a specific sticker on a card
   * GET /cards/{id}/stickers/{idSticker}
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of sticker [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getCardsIdStickersIdsticker(id: string | number, idSticker: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/cards/{id}/stickers/{idSticker}", { "id": id, "idSticker": idSticker }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a new Card
   * Create a new card. Query parameters may also be replaced with a JSON request body instead.
   * POST /cards
   * Known query params:
   *   - `name` — The name for the card
   *   - `desc` — The description for the card
   *   - `pos` — The position of the new card. `top`, `bottom`, or a positive float
   *   - `due` — A due date for the card
   *   - `start` — The start date of a card, or `null`
   *   - `dueComplete` — Whether the status of the card is complete
   *   - `idList` (required) — The ID of the list the card should be created in
   *   - `idMembers` — Comma-separated list of member IDs to add to the card
   *   - `idLabels` — Comma-separated list of label IDs to add to the card
   *   - `urlSource` — A URL starting with `http://` or `https://`. The URL will be attached to the card upon creation.
   *   - `fileSource`
   *   - `mimeType` — The mimeType of the attachment. Max length 256
   *   - `idCardSource` — The ID of a card to copy into the new card
   *   - `keepFromSource` — If using `idCardSource` you can specify which properties to copy over. `all` or comma-separated list of: `attachments,checklists,customFields,comments,due,start,labels,members,s
   *   - `address` — For use with/by the Map View
   *   - `locationName` — For use with/by the Map View
   *   - `coordinates` — For use with/by the Map View. Should take the form latitude,longitude
   *   - `cardRole` — For displaying cards in different ways based on the card name. Board cards must have a name that is a link to a Trello board. Mirror cards must have a name that is a link to a Trello 
   */
  postCards(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/cards",
      query: query as any,
      body,
    });
  }

  /**
   * Add a new comment to a Card
   * Add a new comment to a card
   * POST /cards/{id}/actions/comments
   * Known query params:
   *   - `text` (required) — The comment
   */
  postCardsIdActionsComments(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/actions/comments", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create Attachment On Card
   * Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to remix the project in order to view it.
   * POST /cards/{id}/attachments
   * Known query params:
   *   - `name` — The name of the attachment. Max length 256.
   *   - `file` — The file to attach, as multipart/form-data
   *   - `mimeType` — The mimeType of the attachment. Max length 256
   *   - `url` — A URL to attach. Must start with `http://` or `https://`
   *   - `setCover` — Determines whether to use the new attachment as a cover for the Card.
   */
  postCardsIdAttachments(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/attachments", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create Checklist on a Card
   * Create a new checklist on a card
   * POST /cards/{id}/checklists
   * Known query params:
   *   - `name` — The name of the checklist
   *   - `idChecklistSource` — The ID of a source checklist to copy into the new one
   *   - `pos` — The position of the checklist on the card. One of: `top`, `bottom`, or a positive number.
   */
  postCardsIdChecklists(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/checklists", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Add a Label to a Card
   * Add a label to a card
   * POST /cards/{id}/idLabels
   * Known query params:
   *   - `value` — The ID of the label to add
   */
  postCardsIdIdlabels(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/idLabels", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Add a Member to a Card
   * Add a member to a card
   * POST /cards/{id}/idMembers
   * Known query params:
   *   - `value` — The ID of the Member to add to the card
   */
  postCardsIdIdmembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/idMembers", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a new Label on a Card
   * Create a new label for the board and add it to the given card.
   * POST /cards/{id}/labels
   * Known query params:
   *   - `color` (required) — A valid label color or `null`. See [labels](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `name` — A name for the label
   */
  postCardsIdLabels(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/labels", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Mark a Card's Notifications as read
   * Mark notifications about this card as read
   * POST /cards/{id}/markAssociatedNotificationsRead
   */
  postCardsIdMarkassociatednotificationsread(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/markAssociatedNotificationsRead", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Add a Sticker to a Card
   * Add a sticker to a card
   * POST /cards/{id}/stickers
   * Known query params:
   *   - `image` (required) — For custom stickers, the id of the sticker. For default stickers, the string identifier (like 'taco-cool', see below)
   *   - `top` (required) — The top position of the sticker, from -60 to 100
   *   - `left` (required) — The left position of the sticker, from -60 to 100
   *   - `zIndex` (required) — The z-index of the sticker
   *   - `rotate` — The rotation of the sticker
   */
  postCardsIdStickers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/cards/{id}/stickers", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Card
   * Update a card. Query parameters may also be replaced with a JSON request body instead.
   * PUT /cards/{id}
   * Known query params:
   *   - `name` — The new name for the card
   *   - `desc` — The new description for the card
   *   - `closed` — Whether the card should be archived (closed: true)
   *   - `idMembers` — Comma-separated list of member IDs
   *   - `idAttachmentCover` — The ID of the image attachment the card should use as its cover, or null for none
   *   - `idList` — The ID of the list the card should be in
   *   - `idLabels` — Comma-separated list of label IDs
   *   - `idBoard` — The ID of the board the card should be on
   *   - `pos` — The position of the card in its list. `top`, `bottom`, or a positive float
   *   - `due` — When the card is due, or `null`
   *   - `start` — The start date of a card, or `null`
   *   - `dueComplete` — Whether the status of the card is complete
   *   - `subscribed` — Whether the member is should be subscribed to the card
   *   - `address` — For use with/by the Map View
   *   - `locationName` — For use with/by the Map View
   *   - `coordinates` — For use with/by the Map View. Should be latitude,longitude
   *   - `cover` — Updates the card's cover  | Option | Values | About |  |--------|--------|-------|  | color | `pink`, `yellow`, `lime`, `blue`, `black`, `orange`, `red`, `purple`, `sky`, `green` | Makes
   */
  putCardsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/cards/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update Comment Action on a Card
   * Update an existing comment
   * PUT /cards/{id}/actions/{idAction}/comments
   * Known query params:
   *   - `text` (required) — The new text for the comment
   */
  putCardsIdActionsIdactionComments(id: string | number, idAction: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/cards/{id}/actions/{idAction}/comments", { "id": id, "idAction": idAction }),
      query: query as any,
      body,
    });
  }

  /**
   * Update Checkitem on Checklist on Card
   * Update an item in a checklist on a card.
   * PUT /cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}
   * Known query params:
   *   - `pos` — `top`, `bottom`, or a positive float
   */
  putCardsIdcardChecklistIdchecklistCheckitemIdcheckitem(idCard: string | number, idCheckItem: string | number, idChecklist: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}", { "idCard": idCard, "idCheckItem": idCheckItem, "idChecklist": idChecklist }),
      query: query as any,
      body,
    });
  }

  /**
   * Update Custom Field item on Card
   * Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/gett
   * PUT /cards/{idCard}/customField/{idCustomField}/item
   */
  putCardsIdcardCustomfieldIdcustomfieldItem(idCard: string | number, idCustomField: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/cards/{idCard}/customField/{idCustomField}/item", { "idCard": idCard, "idCustomField": idCustomField }),
      query: query as any,
      body,
    });
  }

  /**
   * Update Multiple Custom Field items on Card
   * Setting, updating, and removing the values for multiple Custom Fields on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest
   * PUT /cards/{idCard}/customFields
   */
  putCardsIdcardCustomfields(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: "/cards/{idCard}/customFields",
      query: query as any,
      body,
    });
  }

  /**
   * Update a checkItem on a Card
   * Update an item in a checklist on a card.
   * PUT /cards/{id}/checkItem/{idCheckItem}
   * Known query params:
   *   - `name` — The new name for the checklist item
   *   - `state` — One of: `complete`, `incomplete`
   *   - `idChecklist` — The ID of the checklist this item is in
   *   - `pos` — `top`, `bottom`, or a positive float
   *   - `due` — A due date for the checkitem
   *   - `dueReminder` — A dueReminder for the due date on the checkitem
   *   - `idMember` — The ID of the member to remove from the card
   */
  putCardsIdCheckitemIdcheckitem(id: string | number, idCheckItem: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/cards/{id}/checkItem/{idCheckItem}", { "id": id, "idCheckItem": idCheckItem }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Sticker on a Card
   * Update a sticker on a card
   * PUT /cards/{id}/stickers/{idSticker}
   * Known query params:
   *   - `top` (required) — The top position of the sticker, from -60 to 100
   *   - `left` (required) — The left position of the sticker, from -60 to 100
   *   - `zIndex` (required) — The z-index of the sticker
   *   - `rotate` — The rotation of the sticker
   */
  putCardsIdStickersIdsticker(id: string | number, idSticker: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/cards/{id}/stickers/{idSticker}", { "id": id, "idSticker": idSticker }),
      query: query as any,
      body,
    });
  }
}
