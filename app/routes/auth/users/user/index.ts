import Route from '@ember/routing/route';
import type { ModelFrom } from '../../../../helpers/types/model-from';
import UserModel from '../../../../models/user';
import type { AuthUsersUserRouteModel } from '../user';

export default class AuthUsersUserIndexRoute extends Route {
  model(): AuthUsersUserRouteModel {
    const model = this.modelFor('auth.users.user');

    assertUserModel(model);

    return model;
  }
}

export type AuthUsersUserIndexRouteModel = ModelFrom<AuthUsersUserIndexRoute>;

function assertUserModel(
  model: unknown,
): asserts model is AuthUsersUserRouteModel {
  if (!(model instanceof UserModel)) {
    throw new Error('Expected auth.users.user model');
  }
}
