// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class ApplicationsResource {
  constructor(private http: HttpClient) {}

  /**
   * Get Application's compliance data
   * GET /applications/{key}/compliance
   */
  applicationsKeyCompliance(key: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/applications/{key}/compliance", { "key": key }),
      query: query as any,
      body,
    });
  }
}
