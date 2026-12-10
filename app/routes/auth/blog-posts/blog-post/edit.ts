import Route from '@ember/routing/route';
import type { ModelFrom } from '../../../../helpers/types/model-from';
import BlogPostModel from '../../../../models/blog-post';
import type { AuthBlogPostsBlogPostRouteModel } from '../blog-post';
import type AuthBlogPostsBlogPostEditController from '../../../../controllers/auth/blog-posts/blog-post/edit';

export default class AuthBlogPostsBlogPostEditRoute extends Route {
  model(): AuthBlogPostsBlogPostRouteModel {
    const model = this.modelFor('auth.blog-posts.blog-post');

    assertBlogPostModel(model);

    return model;
  }

  resetController(
    controller: AuthBlogPostsBlogPostEditController,
    isExiting: boolean,
  ) {
    if (isExiting) controller.saveFailed = false;
    if (isExiting && controller.model.hasDirtyAttributes) {
      controller.model.rollbackAttributes();
    }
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
