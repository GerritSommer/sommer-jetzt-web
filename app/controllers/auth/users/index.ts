import { service } from '@ember/service';
import Controller from '@ember/controller';
import { registerDestructor } from '@ember/destroyable';

import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from '@ember-data/store';
import type RouterService from '@ember/routing/router-service';
import type AuthUsersIndexRoute from 'ember-ui/routes/auth/users/index';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class AuthUsersIndexController extends Controller {
  @service declare store: StoreService;
  @service declare router: RouterService;

  declare model: ModelFrom<AuthUsersIndexRoute>;

  @tracked searchValue = '';

  #searchTimeout: ReturnType<typeof setTimeout> | undefined;
  #hasRegisteredSearchCleanup = false;

  get users() {
    return this.model;
  }

  get role() {
    const role = this.router.currentRoute?.queryParams['role'];
    return role === 'admin' || role === 'guest' || role === 'owner' ? role : '';
  }

  get search() {
    return this.searchValue;
  }

  set search(value) {
    this.searchValue = value;

    if (!this.#hasRegisteredSearchCleanup) {
      this.#hasRegisteredSearchCleanup = true;
      registerDestructor(this, this.#clearSearchTimeout);
    }

    this.#clearSearchTimeout();

    this.#searchTimeout = setTimeout(() => {
      this.debounceSearch(value);
    }, 250);
  }

  @action
  debounceSearch(value: string) {
    this.router.transitionTo({ queryParams: { search: value, number: 1 } });
  }

  #clearSearchTimeout = () => {
    if (this.#searchTimeout) {
      clearTimeout(this.#searchTimeout);
      this.#searchTimeout = undefined;
    }
  };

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
