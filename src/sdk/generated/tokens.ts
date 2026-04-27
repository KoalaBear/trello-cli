// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class TokensResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete a Token
   * Delete a token.
   * DELETE /tokens/{token}/
   */
  deleteToken(token: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/tokens/{token}/", { "token": token }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete a Webhook created by Token
   * Delete a webhook created with given token.
   * DELETE /tokens/{token}/webhooks/{idWebhook}
   */
  deleteTokensTokenWebhooksIdwebhook(token: string | number, idWebhook: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/tokens/{token}/webhooks/{idWebhook}", { "token": token, "idWebhook": idWebhook }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Token
   * Retrieve information about a token.
   * GET /tokens/{token}
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of `dateCreated`, `dateExpires`, `idMember`, `identifier`, `permissions`
   *   - `webhooks` — Determines whether to include webhooks.
   */
  getTokensToken(token: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/tokens/{token}", { "token": token }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Token's Member
   * Retrieve information about a token's owner by token.
   * GET /tokens/{token}/member
   * Known query params:
   *   - `fields` — `all` or a comma-separated list of valid fields for [Member Object](/cloud/trello/guides/rest-api/object-definitions/).
   */
  getTokensTokenMember(token: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/tokens/{token}/member", { "token": token }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Webhooks for Token
   * Retrieve all webhooks created with a Token.
   * GET /tokens/{token}/webhooks
   */
  getTokensTokenWebhooks(token: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/tokens/{token}/webhooks", { "token": token }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Webhook belonging to a Token
   * Retrieve a webhook created with a Token.
   * GET /tokens/{token}/webhooks/{idWebhook}
   */
  getTokensTokenWebhooksIdwebhook(token: string | number, idWebhook: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/tokens/{token}/webhooks/{idWebhook}", { "token": token, "idWebhook": idWebhook }),
      query: query as any,
      body,
    });
  }

  /**
   * Create Webhooks for Token
   * Create a new webhook for a Token.
   * POST /tokens/{token}/webhooks
   * Known query params:
   *   - `description` — A description to be displayed when retrieving information about the webhook.
   *   - `callbackURL` (required) — The URL that the webhook should POST information to.
   *   - `idModel` (required) — ID of the object to create a webhook on.
   */
  postTokensTokenWebhooks(token: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/tokens/{token}/webhooks", { "token": token }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Webhook created by Token
   * PUT /tokens/{token}/webhooks/{idWebhook}
   * Known query params:
   *   - `description` — A description to be displayed when retrieving information about the webhook.
   *   - `callbackURL` — The URL that the webhook should `POST` information to.
   *   - `idModel` — ID of the object that the webhook is on.
   */
  tokenstokenwebhooks1(token: string | number, idWebhook: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/tokens/{token}/webhooks/{idWebhook}", { "token": token, "idWebhook": idWebhook }),
      query: query as any,
      body,
    });
  }
}
