import Route from '@ember/routing/route';

export default class AuthUsersIndexRoute extends Route {
  model() {
    return this.modelFor('auth.users');
  }
}

// export default class AuthUsersUserEditRoute extends Route {
//   model() {
//     return this.modelFor('auth.users.user') as AuthUsersUserRouteModel;
//   }
// }

// export type AuthUsersUserEditRouteModel = ModelFrom<AuthUsersUserEditRoute>;
