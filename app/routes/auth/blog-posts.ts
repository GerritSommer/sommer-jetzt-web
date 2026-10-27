import { service } from '@ember/service';
import Route from '@ember/routing/route';

import type EmberArray from '@ember/array';
import type StoreService from '@ember-data/store';
import { query } from '@ember-data/legacy-compat/builders';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type BlogPostModel from 'ember-ui/models/blog-post';
import type { DataArrayMeta } from 'global';

type BlogPostsCollection = EmberArray<BlogPostModel> & {
  meta: DataArrayMeta;
};

export default class AuthBlogPostsRoute extends Route {
  @service declare store: StoreService;

  async model(): Promise<BlogPostsCollection> {
    const { content } = await this.store.request(
      query<BlogPostModel>('blog-post', {}),
    );
    const posts = content as unknown as BlogPostsCollection;

    return posts;
  }
}

export type AuthBlogPostsRouteModel = ModelFrom<AuthBlogPostsRoute>;
