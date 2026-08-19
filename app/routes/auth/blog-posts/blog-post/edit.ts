import Route from '@ember/routing/route';
import type { ModelFrom } from '../../../../helpers/types/model-from';
import BlogPostModel from '../../../../models/blog-post';
import type { AuthBlogPostsBlogPostRouteModel } from '../blog-post';

export default class AuthBlogPostsBlogPostEditRoute extends Route {
  model(): AuthBlogPostsBlogPostRouteModel {
    const model = this.modelFor('auth.blog-posts.blog-post');

    assertBlogPostModel(model);

    return model;
  }
}

export type AuthBlogPostsBlogPostEditRouteModel =
  ModelFrom<AuthBlogPostsBlogPostEditRoute>;

function assertBlogPostModel(
  model: unknown,
): asserts model is AuthBlogPostsBlogPostRouteModel {
  if (!(model instanceof BlogPostModel)) {
    throw new Error('Expected auth.blog-posts.blog-post model');
  }
}
