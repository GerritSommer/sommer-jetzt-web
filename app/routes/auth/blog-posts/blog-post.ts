import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from 'ember-ui/services/store';

export default class AuthBlogPostsBlogPostRoute extends Route {
  @service declare store: StoreService;

  model(params: { blog_post_id: number }) {
    const cachedRecord = this.store.peekRecord(
      'blog-post',
      params.blog_post_id,
    );
    return (
      cachedRecord || this.store.findRecord('blog-post', params.blog_post_id)
    );
  }
}

export type AuthBlogPostsBlogPostRouteModel =
  ModelFrom<AuthBlogPostsBlogPostRoute>;
