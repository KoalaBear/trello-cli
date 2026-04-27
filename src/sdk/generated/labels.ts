// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class LabelsResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete a Label
   * Delete a label by ID.
   * DELETE /labels/{id}
   */
  deleteLabelsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/labels/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Label
   * Get information about a single Label.
   * GET /labels/{id}
   * Known query params:
   *   - `fields` — all or a comma-separated list of [fields](/cloud/trello/guides/rest-api/object-definitions/)
   */
  getLabelsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/labels/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a Label
   * Create a new Label on a Board.
   * POST /labels
   * Known query params:
   *   - `name` (required) — Name for the label
   *   - `color` (required) — The color for the label.
   *   - `idBoard` (required) — The ID of the Board to create the Label on.
   */
  postLabels(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/labels",
      query: query as any,
      body,
    });
  }

  /**
   * Update a Label
   * Update a label by ID.
   * PUT /labels/{id}
   * Known query params:
   *   - `name` — The new name for the label
   *   - `color` — The new color for the label. See: [fields](/cloud/trello/guides/rest-api/object-definitions/) for color options
   */
  putLabelsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/labels/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a field on a label
   * Update a field on a label.
   * PUT /labels/{id}/{field}
   * Known query params:
   *   - `value` (required) — The new value for the field.
   */
  putLabelsIdField(id: string | number, field: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/labels/{id}/{field}", { "id": id, "field": field }),
      query: query as any,
      body,
    });
  }
}
