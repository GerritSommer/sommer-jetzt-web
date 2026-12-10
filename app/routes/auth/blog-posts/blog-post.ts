import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from '@ember-data/store';
import { findRecord } from '@ember-data/legacy-compat/builders';
import type BlogPostModel from '../../../models/blog-post';
import { stringParam } from '../../../utils/route-params';

export default class AuthBlogPostsBlogPostRoute extends Route {
  @service declare store: StoreService;

  async model(params: Record<string, unknown>) {
    const blogPostId = stringParam(params, 'blog_post_id');
    const cachedRecord = this.store.peekRecord<BlogPostModel>(
      'blog-post',
      blogPostId,
    );
    if (typeof cachedRecord?.bodyHtml === 'string') return cachedRecord;

    const { content } = await this.store.request(
      findRecord<BlogPostModel>('blog-post', blogPostId, { reload: true }),
    );
    return content;
  }
}

export type AuthBlogPostsBlogPostRouteModel =
  ModelFrom<AuthBlogPostsBlogPostRoute>;
