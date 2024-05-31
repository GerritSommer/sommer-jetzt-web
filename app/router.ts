import EmberRouter from '@ember/routing/router';
import config from 'ember-ui/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route('auth', function () {
    this.route('index', { path: '' }, function () {});
    this.route('users', function () {
      this.route('user');
    });
  });

  this.route('login', function () {});
  this.route('index', { path: '' }, function () {});
});
