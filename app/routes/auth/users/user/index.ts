import Route from '@ember/routing/route';
import type { AuthUsersUserRouteModel } from '../user';

export default class AuthUsersUserIndexRoute extends Route {
  model() {
    return this.modelFor('auth.users.user') as AuthUsersUserRouteModel;
  }
}
