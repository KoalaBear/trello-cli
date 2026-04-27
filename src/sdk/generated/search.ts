// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class SearchResource {
  constructor(private http: HttpClient) {}

  /**
   * Search Trello
   * Find what you're looking for in Trello
   * GET /search
   * Known query params:
   *   - `query` (required) — The search query with a length of 1 to 16384 characters
   *   - `idBoards` — `mine` or a comma-separated list of Board IDs
   *   - `idOrganizations` — A comma-separated list of Organization IDs
   *   - `idCards` — A comma-separated list of Card IDs
   *   - `modelTypes` — What type or types of Trello objects you want to search. all or a comma-separated list of: `actions`, `boards`, `cards`, `members`, `organizations`
   *   - `board_fields` — all or a comma-separated list of: `closed`, `dateLastActivity`, `dateLastView`, `desc`, `descData`, `idOrganization`, `invitations`, `invited`, `labelNames`, `memberships`, `name`
   *   - `boards_limit` — The maximum number of boards returned. Maximum: 1000
   *   - `board_organization` — Whether to include the parent organization with board results
   *   - `card_fields` — all or a comma-separated list of: `badges`, `checkItemStates`, `closed`, `dateLastActivity`, `desc`, `descData`, `due`, `idAttachmentCover`, `idBoard`, `idChecklists`, `idLabels`, 
   *   - `cards_limit` — The maximum number of cards to return. Maximum: 1000
   *   - `cards_page` — The page of results for cards. Maximum: 100
   *   - `card_board` — Whether to include the parent board with card results
   *   - `card_list` — Whether to include the parent list with card results
   *   - `card_members` — Whether to include member objects with card results
   *   - `card_stickers` — Whether to include sticker objects with card results
   *   - `card_attachments` — Whether to include attachment objects with card results. A boolean value (true or false) or cover for only card cover attachments.
   *   - `organization_fields` — all or a comma-separated list of billableMemberCount, desc, descData, displayName, idBoards, invitations, invited, logoHash, memberships, name, powerUps, prefs, premiumFeat
   *   - `organizations_limit` — The maximum number of Workspaces to return. Maximum 1000
   *   - `member_fields` — all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url, username
   *   - `members_limit` — The maximum number of members to return. Maximum 1000
   *   - `partial` — By default, Trello searches for each word in your query against exactly matching words within Member content. Specifying partial to be true means that we will look for content that sta
   */
  getSearch(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: "/search",
      query: query as any,
      body,
    });
  }

  /**
   * Search for Members
   * Search for Trello members.
   * GET /search/members/
   * Known query params:
   *   - `query` (required) — Search query 1 to 16384 characters long
   *   - `limit` — The maximum number of results to return. Maximum of 20.
   *   - `idBoard`
   *   - `idOrganization`
   *   - `onlyOrgMembers`
   */
  getSearchMembers(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: "/search/members/",
      query: query as any,
      body,
    });
  }
}
