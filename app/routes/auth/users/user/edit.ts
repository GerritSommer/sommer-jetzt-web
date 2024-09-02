import Route from '@ember/routing/route';
import type { AuthUsersUserRouteModel } from '../user';
import type { ModelFrom } from '../../../../helpers/types/model-from';

export default class AuthUsersUserEditRoute extends Route {
  model() {
    return this.modelFor('auth.users.user') as AuthUsersUserRouteModel;
  }
}

export type AuthUsersUserEditRouteModel = ModelFrom<AuthUsersUserEditRoute>;
