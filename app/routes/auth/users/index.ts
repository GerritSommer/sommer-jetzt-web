import Route from '@ember/routing/route';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type AuthUsersRoute from '../users';
import type { AuthUsersQueryParams } from '../users';
import type AuthUsersIndexController from 'ember-ui/controllers/auth/users/index';
import type Transition from '@ember/routing/transition';
import type { DataArrayMeta } from 'global';
import type DS from 'ember-data';

export default class AuthUsersIndexRoute extends Route {
  model() {
    const users = this.modelFor('auth.users');
    return users;
  }

  setupController(
    controller: AuthUsersIndexController,
    model: AuthUsersIndexRouteModel,
    transition: Transition,
  ) {
    const params = this.paramsFor(
      'auth.users',
    ) as unknown as AuthUsersQueryParams;
    if ('search' in params) {
      controller.searchValue = params.search;
    }

    super.setupController(controller, model, transition);
  }
}

export type AuthUsersIndexRouteModel = ModelFrom<AuthUsersIndexRoute>;
