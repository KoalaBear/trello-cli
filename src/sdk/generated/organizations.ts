// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class OrganizationsResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete an Organization
   * DELETE /organizations/{id}
   */
  deleteOrganizationsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/organizations/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete Logo for Organization
   * Delete a the logo from a Workspace
   * DELETE /organizations/{id}/logo
   */
  deleteOrganizationsIdLogo(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/organizations/{id}/logo", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove a Member from an Organization
   * Remove a member from a Workspace
   * DELETE /organizations/{id}/members/{idMember}
   */
  deleteOrganizationsIdMembers(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/organizations/{id}/members/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove the associated Google Apps domain from a Workspace
   * DELETE /organizations/{id}/prefs/associatedDomain
   */
  deleteOrganizationsIdPrefsAssociateddomain(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/organizations/{id}/prefs/associatedDomain", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete the email domain restriction on who can be invited to the Workspace
   * Remove the email domain restriction on who can be invited to the Workspace
   * DELETE /organizations/{id}/prefs/orgInviteRestrict
   */
  deleteOrganizationsIdPrefsOrginviterestrict(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/organizations/{id}/prefs/orgInviteRestrict", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete an Organization's Tag
   * Delete an organization's tag
   * DELETE /organizations/{id}/tags/{idTag}
   */
  deleteOrganizationsIdTagsIdtag(id: string | number, idTag: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/organizations/{id}/tags/{idTag}", { "id": id, "idTag": idTag }),
      query: query as any,
      body,
    });
  }

  /**
   * Get an Organization
   * GET /organizations/{id}
   */
  getOrganizationsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Actions for Organization
   * List the actions on a Workspace
   * GET /organizations/{id}/actions
   */
  getOrganizationsIdActions(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/actions", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Boards in an Organization
   * List the boards in a Workspace
   * GET /organizations/{id}/boards
   * Known query params:
   *   - `filter` — `all` or a comma-separated list of: `open`, `closed`, `members`, `organization`, `public`
   *   - `fields` — `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getOrganizationsIdBoards(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/boards", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Retrieve Organization's Exports
   * Retrieve the exports that exist for the given organization
   * GET /organizations/{id}/exports
   */
  getOrganizationsIdExports(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/exports", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get field on Organization
   * GET /organizations/{id}/{field}
   */
  getOrganizationsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the Members of an Organization
   * List the members in a Workspace
   * GET /organizations/{id}/members
   */
  getOrganizationsIdMembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/members", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Memberships of an Organization
   * List the memberships of a Workspace
   * GET /organizations/{id}/memberships
   * Known query params:
   *   - `filter` — `all` or a comma-separated list of: `active`, `admin`, `deactivated`, `me`, `normal`
   *   - `member` — Whether to include the Member objects with the Memberships
   */
  getOrganizationsIdMemberships(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/memberships", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Membership of an Organization
   * Get a single Membership for an Organization
   * GET /organizations/{id}/memberships/{idMembership}
   * Known query params:
   *   - `member` — Whether to include the Member object in the response
   */
  getOrganizationsIdMembershipsIdmembership(id: string | number, idMembership: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/memberships/{idMembership}", { "id": id, "idMembership": idMembership }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Organizations new billable guests
   * Used to check whether the given board has new billable guests on it.
   * GET /organizations/{id}/newBillableGuests/{idBoard}
   */
  getOrganizationsIdNewbillableguestsIdboard(id: string | number, idBoard: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/newBillableGuests/{idBoard}", { "id": id, "idBoard": idBoard }),
      query: query as any,
      body,
    });
  }

  /**
   * Get the pluginData Scoped to Organization
   * Get organization scoped pluginData on this Workspace
   * GET /organizations/{id}/pluginData
   */
  getOrganizationsIdPlugindata(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/pluginData", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Tags of an Organization
   * List the organization's collections
   * GET /organizations/{id}/tags
   */
  getOrganizationsIdTags(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/organizations/{id}/tags", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove a Member from an Organization and all Organization Boards
   * Remove a member from a Workspace and from all Workspace boards
   * DELETE /organizations/{id}/members/{idMember}/all
   */
  organizationsIdMembersIdmemberAll(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/organizations/{id}/members/{idMember}/all", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a new Organization
   * Create a new Workspace
   * POST /organizations
   * Known query params:
   *   - `displayName` (required) — The name to display for the Organization
   *   - `desc` — The description for the organizations
   *   - `name` — A string with a length of at least 3. Only lowercase letters, underscores, and numbers are allowed. If the name contains invalid characters, they will be removed. If the name conflicts wi
   *   - `website` — A URL starting with `http://` or `https://`
   */
  postOrganizations(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/organizations",
      query: query as any,
      body,
    });
  }

  /**
   * Create Export for Organizations
   * Kick off CSV export for an organization
   * POST /organizations/{id}/exports
   * Known query params:
   *   - `attachments` — Whether the CSV should include attachments or not.
   */
  postOrganizationsIdExports(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/organizations/{id}/exports", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update logo for an Organization
   * Set the logo image for a Workspace
   * POST /organizations/{id}/logo
   * Known query params:
   *   - `file` — Image file for the logo
   */
  postOrganizationsIdLogo(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/organizations/{id}/logo", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Tag in Organization
   * Create a Tag in an Organization
   * POST /organizations/{id}/tags
   */
  postOrganizationsIdTags(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/organizations/{id}/tags", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update an Organization
   * Update an organization
   * PUT /organizations/{id}
   * Known query params:
   *   - `name` — A new name for the organization. At least 3 lowercase letters, underscores, and numbers. Must be unique
   *   - `displayName` — A new displayName for the organization. Must be at least 1 character long and not begin or end with a space.
   *   - `desc` — A new description for the organization
   *   - `website` — A URL starting with `http://`, `https://`, or `null`
   *   - `prefs/associatedDomain` — The Google Apps domain to link this org to.
   *   - `prefs/externalMembersDisabled` — Whether non-workspace members can be added to boards inside the Workspace
   *   - `prefs/googleAppsVersion` — `1` or `2`
   *   - `prefs/boardVisibilityRestrict/org` — Who on the Workspace can make Workspace visible boards. One of `admin`, `none`, `org`
   *   - `prefs/boardVisibilityRestrict/private` — Who can make private boards. One of: `admin`, `none`, `org`
   *   - `prefs/boardVisibilityRestrict/public` — Who on the Workspace can make public boards. One of: `admin`, `none`, `org`
   *   - `prefs/orgInviteRestrict` — An email address with optional wildcard characters. (E.g. `subdomain.*.trello.com`)
   *   - `prefs/permissionLevel` — Whether the Workspace page is publicly visible. One of: `private`, `public`
   */
  putOrganizationsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/organizations/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update an Organization's Members
   * PUT /organizations/{id}/members
   * Known query params:
   *   - `email` (required) — An email address
   *   - `fullName` (required) — Name for the member, at least 1 character not beginning or ending with a space
   *   - `type` — One of: `admin`, `normal`
   */
  putOrganizationsIdMembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/organizations/{id}/members", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Member of an Organization
   * Add a member to a Workspace or update their member type.
   * PUT /organizations/{id}/members/{idMember}
   * Known query params:
   *   - `type` (required) — One of: `admin`, `normal`
   */
  putOrganizationsIdMembersIdmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/organizations/{id}/members/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Deactivate or reactivate a member of an Organization
   * Deactivate or reactivate a member of a Workspace
   * PUT /organizations/{id}/members/{idMember}/deactivated
   * Known query params:
   *   - `value` (required)
   */
  putOrganizationsIdMembersIdmemberDeactivated(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/organizations/{id}/members/{idMember}/deactivated", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }
}
