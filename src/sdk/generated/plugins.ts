// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class PluginsResource {
  constructor(private http: HttpClient) {}

  /**
   * Get a Plugin
   * Get plugins
   * GET /plugins/{id}/
   */
  getPluginsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/plugins/{id}/", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Plugin's Member privacy compliance
   * GET /plugins/{id}/compliance/memberPrivacy
   */
  getPluginsIdComplianceMemberprivacy(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/plugins/{id}/compliance/memberPrivacy", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Listing for Plugin
   * Create a new listing for a given locale for your Power-Up
   * POST /plugins/{idPlugin}/listing
   */
  postPluginsIdpluginListing(idPlugin: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/plugins/{idPlugin}/listing", { "idPlugin": idPlugin }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Plugin
   * PUT /plugins/{id}/
   */
  putPluginsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/plugins/{id}/", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Updating Plugin's Listing
   * Update an existing listing for your Power-Up
   * PUT /plugins/{idPlugin}/listings/{idListing}
   */
  putPluginsIdpluginListingsIdlisting(idPlugin: string | number, idListing: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/plugins/{idPlugin}/listings/{idListing}", { "idPlugin": idPlugin, "idListing": idListing }),
      query: query as any,
      body,
    });
  }
}
