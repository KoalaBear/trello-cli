// AUTO-GENERATED. Do not edit by hand. Run `npm run generate` to refresh.
import type { HttpClient } from '../http.js';
import { ActionsResource } from './actions.js';
import { ApplicationsResource } from './applications.js';
import { BatchResource } from './batch.js';
import { BoardsResource } from './boards.js';
import { CardsResource } from './cards.js';
import { ChecklistsResource } from './checklists.js';
import { CustomFieldsResource } from './customFields.js';
import { EmojiResource } from './emoji.js';
import { EnterprisesResource } from './enterprises.js';
import { LabelsResource } from './labels.js';
import { ListsResource } from './lists.js';
import { MembersResource } from './members.js';
import { NotificationsResource } from './notifications.js';
import { OrganizationsResource } from './organizations.js';
import { PluginsResource } from './plugins.js';
import { SearchResource } from './search.js';
import { TokensResource } from './tokens.js';
import { WebhooksResource } from './webhooks.js';

/**
 * Composed resource client. Each field exposes the methods for one Trello resource family.
 */
export class TrelloResources {
  readonly actions: ActionsResource;
  readonly applications: ApplicationsResource;
  readonly batch: BatchResource;
  readonly boards: BoardsResource;
  readonly cards: CardsResource;
  readonly checklists: ChecklistsResource;
  readonly customFields: CustomFieldsResource;
  readonly emoji: EmojiResource;
  readonly enterprises: EnterprisesResource;
  readonly labels: LabelsResource;
  readonly lists: ListsResource;
  readonly members: MembersResource;
  readonly notifications: NotificationsResource;
  readonly organizations: OrganizationsResource;
  readonly plugins: PluginsResource;
  readonly search: SearchResource;
  readonly tokens: TokensResource;
  readonly webhooks: WebhooksResource;

  constructor(http: HttpClient) {
    this.actions = new ActionsResource(http);
    this.applications = new ApplicationsResource(http);
    this.batch = new BatchResource(http);
    this.boards = new BoardsResource(http);
    this.cards = new CardsResource(http);
    this.checklists = new ChecklistsResource(http);
    this.customFields = new CustomFieldsResource(http);
    this.emoji = new EmojiResource(http);
    this.enterprises = new EnterprisesResource(http);
    this.labels = new LabelsResource(http);
    this.lists = new ListsResource(http);
    this.members = new MembersResource(http);
    this.notifications = new NotificationsResource(http);
    this.organizations = new OrganizationsResource(http);
    this.plugins = new PluginsResource(http);
    this.search = new SearchResource(http);
    this.tokens = new TokensResource(http);
    this.webhooks = new WebhooksResource(http);
  }
}
