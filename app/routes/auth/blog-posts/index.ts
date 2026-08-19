import Route from '@ember/routing/route';
import type { ModelFrom } from '../../../helpers/types/model-from';
import type { AuthBlogPostsRouteModel } from '../blog-posts';

export default class AuthBlogPostsIndexRoute extends Route {
  model(): AuthBlogPostsRouteModel {
    const model = this.modelFor('auth.blog-posts');

    assertAuthBlogPostsRouteModel(model);

    return model;
  }
}

export type AuthBlogPostsIndexRouteModel = ModelFrom<AuthBlogPostsIndexRoute>;

function assertAuthBlogPostsRouteModel(
  model: unknown,
): asserts model is AuthBlogPostsRouteModel {
  if (typeof model !== 'object' || model === null || !('forEach' in model)) {
    throw new Error('Expected auth.blog-posts model');
  }
}
