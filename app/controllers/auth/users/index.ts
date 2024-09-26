import { service } from '@ember/service';
import Controller from '@ember/controller';

import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from 'ember-ui/services/store';
import type RouterService from '@ember/routing/router-service';
import type AuthUsersIndexRoute from 'ember-ui/routes/auth/users/index';

export default class AuthUsersIndexController extends Controller {
  @service declare store: StoreService;
  @service declare router: RouterService;

  declare model: ModelFrom<AuthUsersIndexRoute>;

  get meta() {
    return this.model.users.meta;
  }

  get users() {
    return this.model.users;
  }

  get params() {
    return this.model.queryParams;
  }

  get search() {
    return this.params.search;
  }

  /**
   * @todo debounce this
   */
  set search(value) {
    this.router.transitionTo({ queryParams: { search: value } });
  }

  formatDate = (date?: Date) => {
    return date
      ? new Intl.DateTimeFormat(undefined, {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }).format(date)
      : '';
  };
}
