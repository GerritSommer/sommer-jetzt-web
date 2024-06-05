import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '../../services/store';
import type Transition from '@ember/routing/transition';
import type AuthUsersController from '../../controllers/auth/users';

export default class AuthUsersRoute extends Route {
  @service declare store: StoreService;

  queryParams = {
    number: {
      refreshModel: true,
    },
    size: {
      refreshModel: true,
    },
  };

  async model(params: { number: number; size: number }) {
    const result = await this.store.query('user', {
      page: params,
    });

    return {
      users: result,
      meta: result.meta,
    };
  }

  setupController(
    controller: AuthUsersController,
    { users, meta },
    transition: Transition,
  ) {
    controller.meta = meta;

    super.setupController(controller, users, transition);
  }
}
