// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class EnterprisesResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete an Organization from an Enterprise.
   * Remove an organization from an enterprise.
   * DELETE /enterprises/{id}/organizations/{idOrg}
   */
  deleteEnterprisesIdOrganizationsIdorg(id: string | number, idOrg: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/enterprises/{id}/organizations/{idOrg}", { "id": id, "idOrg": idOrg }),
      query: query as any,
      body,
    });
  }

  /**
   * Deactivate a Member of an Enterprise.
   * Deactivate a Member of an Enterprise.  NOTE: Deactivation is not possible for enterprises that have opted in to user management via AdminHub.
   * PUT /enterprises/{id}/members/{idMember}/deactivated
   * Known query params:
   *   - `value` (required) — Determines whether the user is deactivated or not.
   *   - `fields` — A comma separated list of any valid values that the [nested member field resource]() accepts.
   *   - `organization_fields` — Any valid value that the [nested organization resource](/cloud/trello/guides/rest-api/nested-resources/) accepts.
   *   - `board_fields` — Any valid value that the [nested board resource](/cloud/trello/guides/rest-api/nested-resources/) accepts.
   */
  enterprisesIdMembersIdMemberDeactivated(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/enterprises/{id}/members/{idMember}/deactivated", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Remove a Member as admin from Enterprise.
   * Remove a member as admin from an enterprise.  NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.
   * DELETE /enterprises/{id}/admins/{idMember}
   */
  enterprisesIdOrganizationsIdmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/enterprises/{id}/admins/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Get an Enterprise
   * Get an enterprise by its ID.
   * GET /enterprises/{id}
   * Known query params:
   *   - `fields` — Comma-separated list of: `id`, `name`, `displayName`, `prefs`, `ssoActivationFailed`, `idAdmins`, `idMembers` (Note that the members array returned will be paginated if `members` is 'no
   *   - `members` — One of: `none`, `normal`, `admins`, `owners`, `all`
   *   - `member_fields` — One of: `avatarHash`, `fullName`, `initials`, `username`
   *   - `member_filter` — Pass a SCIM-style query to filter members. This takes precedence over the all/normal/admins value of members. If any of the member_* args are set, the member array will be pagina
   *   - `member_sort` — This parameter expects a SCIM-style sorting value prefixed by a `-` to sort descending. If no `-` is prefixed, it will be sorted ascending. Note that the members array returned wil
   *   - `member_sortBy` — Deprecated: Please use member_sort. This parameter expects a SCIM-style sorting value. Note that the members array returned will be paginated if `members` is `normal` or `admins`
   *   - `member_sortOrder` — Deprecated: Please use member_sort. One of: `ascending`, `descending`, `asc`, `desc`
   *   - `member_startIndex` — Any integer between 0 and 100.
   *   - `member_count` — 0 to 100
   *   - `organizations` — One of: `none`, `members`, `public`, `all`
   *   - `organization_fields` — Any valid value that the [nested organization field resource]() accepts.
   *   - `organization_paid_accounts` — Whether or not to include paid account information in the returned workspace objects
   *   - `organization_memberships` — Comma-seperated list of: `me`, `normal`, `admin`, `active`, `deactivated`
   */
  getEnterprisesId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Enterprise admin Members
   * Get an enterprise's admin members.
   * GET /enterprises/{id}/admins
   * Known query params:
   *   - `fields` — Any valid value that the [nested member field resource]() accepts.
   */
  getEnterprisesIdAdmins(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/admins", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get auditlog data for an Enterprise
   * Returns an array of Actions related to the Enterprise object. Used for populating data sent to Google Sheets from an Enterprise's audit log page: https://trello.com/e/{enterprise_name}/admin/auditlog.
   * GET /enterprises/{id}/auditlog
   */
  getEnterprisesIdAuditlog(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/auditlog", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get ClaimableOrganizations of an Enterprise
   * Get the Workspaces that are claimable by the enterprise by ID. Can optionally query for workspaces based on activeness/ inactiveness.
   * GET /enterprises/{id}/claimableOrganizations
   * Known query params:
   *   - `limit` — Limits the number of workspaces to be sorted
   *   - `cursor` — Specifies the sort order to return matching documents
   *   - `name` — Name of the enterprise to retrieve workspaces for
   *   - `activeSince` — Date in YYYY-MM-DD format indicating the date to search up to for activeness of workspace
   *   - `inactiveSince` — Date in YYYY-MM-DD format indicating the date to search up to for inactiveness of workspace
   */
  getEnterprisesIdClaimableOrganizations(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/claimableOrganizations", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Members of Enterprise
   * Get the members of an enterprise.
   * GET /enterprises/{id}/members
   * Known query params:
   *   - `fields` — A comma-seperated list of valid [member fields](/cloud/trello/guides/rest-api/object-definitions/#member-object).
   *   - `filter` — Pass a SCIM-style query to filter members. This takes precedence over the all/normal/admins value of members. If any of the below member_* args are set, the member array will be paginat
   *   - `sort` — This parameter expects a SCIM-style sorting value prefixed by a `-` to sort descending. If no `-` is prefixed, it will be sorted ascending. Note that the members array returned will be pa
   *   - `sortBy` — Deprecated: Please use `sort` instead. This parameter expects a SCIM-style sorting value. Note that the members array returned will be paginated if `members` is 'normal' or 'admins'. Pa
   *   - `sortOrder` — Deprecated: Please use `sort` instead. One of: `ascending`, `descending`, `asc`, `desc`.
   *   - `startIndex` — Any integer between 0 and 9999.
   *   - `count` — SCIM-style filter.
   *   - `organization_fields` — Any valid value that the [nested organization field resource](/cloud/trello/guides/rest-api/nested-resources/) accepts.
   *   - `board_fields` — Any valid value that the [nested board resource](/cloud/trello/guides/rest-api/nested-resources/) accepts.
   */
  getEnterprisesIdMembers(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/members", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Member of Enterprise
   * Get a specific member of an enterprise by ID.
   * GET /enterprises/{id}/members/{idMember}
   * Known query params:
   *   - `fields` — A comma separated list of any valid values that the [nested member field resource]() accepts.
   *   - `organization_fields` — Any valid value that the [nested organization field resource](/cloud/trello/guides/rest-api/nested-resources/) accepts.
   *   - `board_fields` — Any valid value that the [nested board resource](/cloud/trello/guides/rest-api/nested-resources/) accepts.
   */
  getEnterprisesIdMembersIdmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/members/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Organizations of an Enterprise
   * Get the organizations of an enterprise.
   * GET /enterprises/{id}/organizations
   * Known query params:
   *   - `fields` — comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)
   *   - `filter`
   *   - `startIndex` — Any integer greater than and equal to 1.
   *   - `count` — Any integer between 0 and 100.
   */
  getEnterprisesIdOrganizations(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/organizations", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Bulk accept a set of organizations to an Enterprise.
   * Accept an array of organizations to an enterprise.  NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in organizations being added to the enterprise a
   * GET /enterprises/{id}/organizations/bulk/{idOrganizations}
   */
  getEnterprisesIdOrganizationsBulkIdOrganizations(id: string | number, idOrganizations: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/organizations/bulk/{idOrganizations}", { "id": id, "idOrganizations": idOrganizations }),
      query: query as any,
      body,
    });
  }

  /**
   * Get PendingOrganizations of an Enterprise
   * Get the Workspaces that are pending for the enterprise by ID.
   * GET /enterprises/{id}/pendingOrganizations
   * Known query params:
   *   - `activeSince` — Date in YYYY-MM-DD format indicating the date to search up to for activeness of workspace
   *   - `inactiveSince` — Date in YYYY-MM-DD format indicating the date to search up to for inactiveness of workspace
   */
  getEnterprisesIdPendingOrganizations(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/pendingOrganizations", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get signupUrl for Enterprise
   * Get the signup URL for an enterprise.
   * GET /enterprises/{id}/signupUrl
   * Known query params:
   *   - `authenticate`
   *   - `confirmationAccepted`
   *   - `returnUrl` — Any valid URL.
   *   - `tosAccepted` — Designates whether the user has seen/consented to the Trello ToS prior to being redirected to the enterprise signup page/their IdP.
   */
  getEnterprisesIdSignupurl(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/signupUrl", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a bulk list of organizations that can be transferred to an enterprise.
   * Get a list of organizations that can be transferred to an enterprise when given a bulk list of organizations.
   * GET /enterprises/{id}/transferrable/bulk/{idOrganizations}
   */
  getEnterprisesIdTransferrableBulkIdOrganizations(id: string | number, idOrganizations: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/transferrable/bulk/{idOrganizations}", { "id": id, "idOrganizations": idOrganizations }),
      query: query as any,
      body,
    });
  }

  /**
   * Get whether an organization can be transferred to an enterprise.
   * GET /enterprises/{id}/transferrable/organization/{idOrganization}
   */
  getEnterprisesIdTransferrableOrganizationIdOrganization(id: string | number, idOrganization: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/transferrable/organization/{idOrganization}", { "id": id, "idOrganization": idOrganization }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Users of an Enterprise
   * Get an enterprise's users. You can choose to retrieve licensed members, board guests, etc. The response is paginated and will return 100 users at a time.
   * GET /enterprises/{id}/members/query
   * Known query params:
   *   - `licensed` — When true, returns members who possess a license for the corresponding Trello Enterprise; when false, returns members who do not. If unspecified, both licensed and unlicensed members 
   *   - `deactivated` — When true, returns members who have been deactivated for the corresponding Trello Enterprise; when false, returns members who have not. If unspecified, both active and deactivated 
   *   - `collaborator` — When true, returns members who are guests on one or more boards in the corresponding Trello Enterprise (but do not possess a license); when false, returns members who are not. If 
   *   - `managed` — When true, returns members who are managed by the corresponding Trello Enterprise; when false, returns members who are not. If unspecified, both managed and unmanaged members will be r
   *   - `admin` — When true, returns members who are administrators of the corresponding Trello Enterprise; when false, returns members who are not. If unspecified, both admin and non-admin members will b
   *   - `activeSince` — Returns only Trello users active since this date (inclusive).
   *   - `inactiveSince` — Returns only Trello users active since this date (inclusive).
   *   - `search` — Returns members with email address or full name that start with the search value.
   *   - `cursor` — Cursor to return next set of results, use cursor returned in the response to query the next batch.
   */
  getUsersId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/enterprises/{id}/members/query", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create an auth Token for an Enterprise.
   * POST /enterprises/{id}/tokens
   * Known query params:
   *   - `expiration` — One of: `1hour`, `1day`, `30days`, `never`
   */
  postEnterprisesIdTokens(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/enterprises/{id}/tokens", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update Member to be admin of Enterprise
   * Make Member an admin of Enterprise.  NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.
   * PUT /enterprises/{id}/admins/{idMember}
   */
  putEnterprisesIdAdminsIdmember(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/enterprises/{id}/admins/{idMember}", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Decline enterpriseJoinRequests from one organization or a bulk list of organizations.
   * Decline enterpriseJoinRequests from one organization or bulk amount of organizations
   * PUT /enterprises/${id}/enterpriseJoinRequest/bulk
   * Known query params:
   *   - `idOrganizations` (required) — An array of IDs of an Organization resource.
   */
  putEnterprisesIdEnterpriseJoinRequestBulk(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/enterprises/${id}/enterpriseJoinRequest/bulk", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Member's licensed status
   * This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or not. Revoking a license will deactivate a Member of an Enterprise.   NOTE: Revoking
   * PUT /enterprises/{id}/members/{idMember}/licensed
   * Known query params:
   *   - `value` (required) — Boolean value to determine whether the user should be given an Enterprise license (true) or not (false).
   */
  putEnterprisesIdMembersIdmemberLicensed(id: string | number, idMember: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/enterprises/{id}/members/{idMember}/licensed", { "id": id, "idMember": idMember }),
      query: query as any,
      body,
    });
  }

  /**
   * Transfer an Organization to an Enterprise.
   * Transfer an organization to an enterprise.  NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynch
   * PUT /enterprises/{id}/organizations
   * Known query params:
   *   - `idOrganization` (required) — ID of Organization to be transferred to Enterprise.
   */
  putEnterprisesIdOrganizations(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/enterprises/{id}/organizations", { "id": id }),
      query: query as any,
      body,
    });
  }
}
