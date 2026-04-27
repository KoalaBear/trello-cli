// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class EmojiResource {
  constructor(private http: HttpClient) {}

  /**
   * List available Emoji
   * GET /emoji
   * Known query params:
   *   - `locale` — The locale to return emoji descriptions and names in. Defaults to the logged in member's locale.
   *   - `spritesheets` — `true` to return spritesheet URLs in the response
   */
  emoji(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: "/emoji",
      query: query as any,
      body,
    });
  }
}
