// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class BatchResource {
  constructor(private http: HttpClient) {}

  /**
   * Batch Requests
   * Make up to 10 GET requests in a single, batched API call.
   * GET /batch
   * Known query params:
   *   - `urls` (required) — A list of API routes. Maximum of 10 routes allowed. The routes should begin with a forward slash and should not include the API version number - e.g. "urls=/members/trello,/car
   */
  getBatch(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: "/batch",
      query: query as any,
      body,
    });
  }
}
