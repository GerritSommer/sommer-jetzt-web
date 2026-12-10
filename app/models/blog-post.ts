import Model, { attr } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';

export default class BlogPostModel extends Model {
  declare [Type]: 'blog-post';

  @attr('string') declare title: string;
  @attr('string') declare description: string;
  @attr('string') declare body: string;
  @attr('string') declare readonly bodyHtml: string | null | undefined;
  @attr() declare images: unknown[];

  @attr('date') declare createdAt: Date;
  @attr('date') declare updatedAt: Date;
}
