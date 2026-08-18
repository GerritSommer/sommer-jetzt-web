import Model, { attr } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';
import type {
  NumberTransform,
  StringTransform,
} from '@ember-data/serializer/transform';

export default class PocketModel extends Model {
  declare [Type]: 'pocket';

  // item_id -> ID
  // A unique identifier matching the saved item. This id must be used to perform any actions through the v3/modify endpoint.

  @attr<NumberTransform>('number') declare favorite: number;
  // 0, 1, 2 -> 1 if the item is archived - 2 if the item should be deleted
  @attr<NumberTransform>('number') declare status: number;
  @attr<NumberTransform>('number') declare timeAdded: number;
  @attr<NumberTransform>('number') declare timeUpdated: number;
  @attr<NumberTransform>('number') declare timeRead: number;
  @attr<NumberTransform>('number') declare timeFavorited: number;
  @attr<NumberTransform>('number') declare sortId: number;
  @attr() declare tags: string[];
  @attr<StringTransform>('string') declare topImageUrl: string;
  // A unique identifier similar to the item_id but is unique to the actual url of the saved item. The resolved_id identifies unique urls. For example a direct link to a New York Times article and a link that redirects (ex a shortened bit.ly url) to the same article will share the same resolved_id. If this value is 0, it means that Pocket has not processed the item. Normally this happens within seconds but is possible you may request the item before it has been resolved.
  @attr<NumberTransform>('number') declare resolvedId: number;
  // The actual url that was saved with the item. This url should be used if the user wants to view the item.
  @attr<StringTransform>('string') declare givenUrl: string;
  @attr<StringTransform>('string') declare givenTitle: string;
  @attr<StringTransform>('string') declare resolvedTitle: string;
  // The final url of the item. For example if the item was a shortened bit.ly link, this will be the actual article the url linked to.
  @attr<StringTransform>('string') declare resolvedUrl: string;
  // The first few lines of the item (articles only)
  @attr<StringTransform>('string') declare excerpt: string;
  @attr<NumberTransform>('number') declare isArticle: number;
  @attr<NumberTransform>('number') declare isIndex: number;
  // 0, 1, or 2 -> 1 if the item has videos in it - 2 if the item is a video
  @attr<NumberTransform>('number') declare hasVideo: number;
  @attr<NumberTransform>('number') declare hasImage: number;
  @attr<NumberTransform>('number') declare wordCount: number;
  @attr<StringTransform>('string') declare lang: string;
  @attr<NumberTransform>('number') declare timeToRead: number;
  @attr<NumberTransform>('number') declare listenDurationEstimate: number;

  // tags - A JSON object of the user tags associated with the item
  // authors - A JSON object listing all of the authors associated with the item
  // images - A JSON object listing all of the images associated with the item
  // videos - A JSON object listing all of the videos associated with the item
}
