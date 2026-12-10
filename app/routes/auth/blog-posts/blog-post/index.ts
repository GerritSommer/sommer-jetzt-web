import Route from '@ember/routing/route';
import BlogPostModel from '../../../../models/blog-post';

export default class AuthBlogPostsBlogPostIndexRoute extends Route {
  model() {
    const post = this.modelFor('auth.blog-posts.blog-post');
    if (!(post instanceof BlogPostModel)) {
      throw new Error('Expected auth.blog-posts.blog-post model');
    }

    return post;
  }
}
