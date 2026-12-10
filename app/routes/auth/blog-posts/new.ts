import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from 'ember-ui/services/store';
import type AuthBlogPostsNewController from '../../../controllers/auth/blog-posts/new';
import type BlogPostModel from '../../../models/blog-post';

export default class AuthBlogPostsNewRoute extends Route {
  @service declare store: StoreService;

  model() {
    return this.store.createRecord<BlogPostModel>('blog-post', {});
  }

  resetController(controller: AuthBlogPostsNewController, isExiting: boolean) {
    if (isExiting) controller.saveFailed = false;
    if (isExiting && controller.model.isNew) {
      controller.model.unloadRecord();
    }
  }
}

export type AuthBlogPostsNewRouteModel = ModelFrom<AuthBlogPostsNewRoute>;
