import Route from '@ember/routing/route';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type AuthUsersRoute from '../users';
import type { AuthUsersQueryParams } from '../users';

export default class AuthUsersIndexRoute extends Route {
  model() {
    const users = this.modelFor('auth.users') as ModelFrom<AuthUsersRoute>;
    const queryParams = this.paramsFor('auth.users') as AuthUsersQueryParams;

    return { users, queryParams };
  }
}
