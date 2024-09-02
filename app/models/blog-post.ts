import Model, { attr } from '@ember-data/model';

export default class BlogPostModel extends Model {
  @attr('string') declare title: string;
  @attr('string') declare description: string;
  @attr('string') declare body: string;

  @attr('date') declare createdAt: Date;
  @attr('date') declare updatedAt: Date;
}

declare module 'ember-data/types/registries/model' {
  export default interface ModelRegistry {
    'blog-post': BlogPostModel;
  }
}
