export { TrelloClient, type TrelloClientOptions } from './client.js';
export {
  HttpClient,
  type HttpClientOptions,
  type RequestOptions,
  type QueryParams,
  type QueryValue,
  DEFAULT_BASE_URL,
} from './http.js';
export {
  type TrelloCredentials,
  buildAuthorizeUrl,
  redact,
  DEFAULT_INTEGRATION_NAME,
} from './auth.js';
export {
  TrelloError,
  TrelloApiError,
  TrelloAuthError,
  TrelloNetworkError,
} from './errors.js';

// Re-export the generated resource classes so library users can name them
// in their own type annotations.
export {
  TrelloResources,
  ActionsResource,
  ApplicationsResource,
  BatchResource,
  BoardsResource,
  CardsResource,
  ChecklistsResource,
  CustomFieldsResource,
  EmojiResource,
  EnterprisesResource,
  LabelsResource,
  ListsResource,
  MembersResource,
  NotificationsResource,
  OrganizationsResource,
  PluginsResource,
  SearchResource,
  TokensResource,
  WebhooksResource,
} from './generated/index.js';
