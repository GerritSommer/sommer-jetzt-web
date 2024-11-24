import { service } from '@ember/service';
import Controller from '@ember/controller';

import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from 'ember-ui/services/store';
import type RouterService from '@ember/routing/router-service';
import type AuthUsersIndexRoute from 'ember-ui/routes/auth/users/index';
import { tracked } from '@glimmer/tracking';
import { debounce } from '@ember/runloop';
import { action } from '@ember/object';

export default class AuthUsersIndexController extends Controller {
  @service declare store: StoreService;
  @service declare router: RouterService;

  declare model: ModelFrom<AuthUsersIndexRoute>;

  @tracked searchValue = '';

  get users() {
    return this.model;
  }

  get search() {
    return this.searchValue;
  }

  set search(value) {
    this.searchValue = value;
    debounce(this, this.debounceSearch, value, 250);
  }

  @action
  debounceSearch(value: string) {
    this.router.transitionTo({ queryParams: { search: value, number: 1 } });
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
