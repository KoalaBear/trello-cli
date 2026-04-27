// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
// Source: spec/trello-openapi.json
import { HttpClient } from '../http.js';

export class CustomFieldsResource {
  constructor(private http: HttpClient) {}

  /**
   * Delete a Custom Field definition
   * Delete a Custom Field from a board.
   * DELETE /customFields/{id}
   */
  deleteCustomfieldsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/customFields/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Delete Option of Custom Field dropdown
   * Delete an option from a Custom Field dropdown.
   * DELETE /customFields/{id}/options/{idCustomFieldOption}
   */
  deleteCustomfieldsOptionsIdcustomfieldoption(id: string | number, idCustomFieldOption: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "DELETE",
      path: HttpClient.substitutePath("/customFields/{id}/options/{idCustomFieldOption}", { "id": id, "idCustomFieldOption": idCustomFieldOption }),
      query: query as any,
      body,
    });
  }

  /**
   * Get a Custom Field
   * GET /customFields/{id}
   */
  getCustomfieldsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/customFields/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Add Option to Custom Field dropdown
   * Add an option to a dropdown Custom Field
   * POST /customFields/{id}/options
   */
  getCustomfieldsIdOptions(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: HttpClient.substitutePath("/customFields/{id}/options", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Get Option of Custom Field dropdown
   * Retrieve a specific, existing Option on a given dropdown-type Custom Field
   * GET /customFields/{id}/options/{idCustomFieldOption}
   */
  getCustomfieldsOptionsIdcustomfieldoption(id: string | number, idCustomFieldOption: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/customFields/{id}/options/{idCustomFieldOption}", { "id": id, "idCustomFieldOption": idCustomFieldOption }),
      query: query as any,
      body,
    });
  }

  /**
   * Create a new Custom Field on a Board
   * Create a new Custom Field on a board.
   * POST /customFields
   */
  postCustomfields(query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: "/customFields",
      query: query as any,
      body,
    });
  }

  /**
   * Get Options of Custom Field drop down
   * Get the options of a drop down Custom Field
   * GET /customFields/{id}/options
   */
  postCustomfieldsIdOptions(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "GET",
      path: HttpClient.substitutePath("/customFields/{id}/options", { "id": id }),
      query: query as any,
      body,
    });
  }

  /**
   * Update a Custom Field definition
   * Update a Custom Field definition.
   * PUT /customFields/{id}
   */
  putCustomfieldsId(id: string | number, query?: Record<string, unknown>, body?: unknown): Promise<unknown> {
    return this.http.request({
      method: "PUT",
      path: HttpClient.substitutePath("/customFields/{id}", { "id": id }),
      query: query as any,
      body,
    });
  }
}
