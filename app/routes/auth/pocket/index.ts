import Route from '@ember/routing/route';
import type AuthPocketIndexController from '../../../controllers/auth/pocket';
import type { ModelFrom } from '../../../helpers/types/model-from';
import type Transition from '@ember/routing/transition';
import type { AuthPocketParams } from '../pocket';
import { action } from '@ember/object';
import type { RouteInfo } from '@ember/routing/router-service';

export default class AuthPocketIndexRoute extends Route {
  setupController(
    controller: AuthPocketIndexController,
    model: AuthUsersIndexRouteModel,
    transition: Transition,
  ) {
    const params = this.paramsFor('auth.pocket') as unknown as AuthPocketParams;

    if ('search' in params) {
      controller.searchValue = params.search;
    }
    if ('number' in params) {
      controller.number = params.number;
    }
    if ('size' in params) {
      controller.size = params.size;
    }
    if ('sort' in params) {
      controller.sort = params.sort;
    }

    super.setupController(controller, model, transition);
  }
}

export type AuthUsersIndexRouteModel = ModelFrom<AuthPocketIndexRoute>;
