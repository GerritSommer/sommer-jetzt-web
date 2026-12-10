import EmberRouter from '@embroider/router';
import config from 'ember-ui/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route('auth', { path: 'private' }, function () {
    this.route('index', { path: '' }, function () {});
    this.route('users', function () {
      this.route('user', { path: '/:user_id' }, function () {
        this.route('edit');
      });
      this.route('new');
    });
    this.route('blog-posts', { path: 'blog' }, function () {
      this.route('blog-post', { path: '/:blog_post_id' }, function () {
        this.route('edit');
      });
      this.route('new');
    });
  });

  this.route('login', function () {});
  this.route('index', { path: '' }, function () {});

  this.route('design', function () {
    this.route('colors');
    this.route('components', function() {
      this.route('buttons');
      this.route('dropdown');
      this.route('drawer');
      this.route('notifications');
    });
  });
});
