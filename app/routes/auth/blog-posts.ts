import { service } from '@ember/service';
import Route from '@ember/routing/route';

import type StoreService from 'ember-ui/services/store';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type BlogPostModel from 'ember-ui/models/blog-post';
import type { DataArrayMeta } from 'global';
// eslint-disable-next-line ember/use-ember-data-rfc-395-imports
import type DS from 'ember-data';

export default class AuthBlogPostsRoute extends Route {
  @service declare store: StoreService;

  async model() {
    const posts = (await this.store.query(
      'blog-post',
      {},
    )) as DS.AdapterPopulatedRecordArray<BlogPostModel> & {
      meta: DataArrayMeta;
    };

    return posts;
  }
}

export type AuthBlogPostsRouteModel = ModelFrom<AuthBlogPostsRoute>;
