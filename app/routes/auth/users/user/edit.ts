import Route from '@ember/routing/route';
import type { AuthUsersUserRouteModel } from '../user';
import type { ModelFrom } from '../../../../helpers/types/model-from';
import UserModel from '../../../../models/user';

export default class AuthUsersUserEditRoute extends Route {
  model(): AuthUsersUserRouteModel {
    const model = this.modelFor('auth.users.user');

    assertUserModel(model);

    return model;
  }
}

export type AuthUsersUserEditRouteModel = ModelFrom<AuthUsersUserEditRoute>;

function assertUserModel(
  model: unknown,
): asserts model is AuthUsersUserRouteModel {
  if (!(model instanceof UserModel)) {
    throw new Error('Expected auth.users.user model to be a user');
  }
}
