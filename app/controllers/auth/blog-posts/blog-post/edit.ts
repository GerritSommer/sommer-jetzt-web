import Controller from '@ember/controller';
import { action } from '@ember/object';
import type { AuthBlogPostsBlogPostRouteModel } from 'ember-ui/routes/auth/blog-posts/blog-post';

export default class AuthBlogPostsBlogPostEditController extends Controller {
  declare model: AuthBlogPostsBlogPostRouteModel;

  @action
  onSave(content: string) {
    this.model.body = content;
    this.model.save();
  }
}
