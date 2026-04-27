// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class WebhooksResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete a Webhook
   * Delete a webhook by ID.
   * DELETE /webhooks/{id}
   */
  deleteWebhooksId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/webhooks/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Webhook
   * Get a webhook by ID. You must use the token query parameter and pass in the token the webhook was created under, or else you will encounter a 'webhook does not belong to token' error.
   * GET /webhooks/{id}
   */
  getWebhooksId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/webhooks/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Webhook
   * Create a new webhook.
   * POST /webhooks/
   * Known query params:
   *   - `description` — A string with a length from `0` to `16384`.
   *   - `callbackURL` (required) — A valid URL that is reachable with a `HEAD` and `POST` request.
   *   - `idModel` (required) — ID of the model to be monitored
   *   - `active` — Determines whether the webhook is active and sending `POST` requests.
   */
  postWebhooks(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/webhooks/",
      query: query as any,
      body,
    });
  }

  /**
   * Update a Webhook
   * Update a webhook by ID.
   * PUT /webhooks/{id}
   * Known query params:
   *   - `description` — A string with a length from `0` to `16384`.
   *   - `callbackURL` — A valid URL that is reachable with a `HEAD` and `POST` request.
   *   - `idModel` — ID of the model to be monitored
   *   - `active` — Determines whether the webhook is active and sending `POST` requests.
   */
  putWebhooksId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/webhooks/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a field on a Webhook
   * GET /webhooks/{id}/{field}
   */
  webhooksidfield(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/webhooks/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }
}
