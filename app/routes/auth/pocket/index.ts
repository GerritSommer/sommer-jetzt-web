import Route from '@ember/routing/route';
import type AuthPocketIndexController from '../../../controllers/auth/pocket/index';
import type { ModelFrom } from '../../../helpers/types/model-from';
import type Transition from '@ember/routing/transition';
import type { AuthPocketParams } from '../pocket';

export default class AuthPocketIndexRoute extends Route {
  setupController(
    controller: AuthPocketIndexController,
    model: AuthUsersIndexRouteModel,
    transition: Transition,
  ) {
    const params = this.paramsFor('auth.pocket');

    if (typeof params['search'] === 'string') {
      controller.searchValue = params['search'];
    }
    if (typeof params['number'] === 'number') {
      controller.number = params['number'];
    }
    if (typeof params['size'] === 'number') {
      controller.size = params['size'];
    }
    if (isPocketSort(params['sort'])) {
      controller.sort = params['sort'];
    }

    super.setupController(controller, model, transition);
  }
}

export type AuthUsersIndexRouteModel = ModelFrom<AuthPocketIndexRoute>;

function isPocketSort(value: unknown): value is AuthPocketParams['sort'] {
  return (
    value === 'newest' ||
    value === 'oldest' ||
    value === 'title' ||
    value === 'site'
  );
}
