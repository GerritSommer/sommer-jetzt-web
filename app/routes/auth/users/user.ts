import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '../../../services/store';
import type { ModelFrom } from '../../../helpers/types/model-from';

export default class AuthUsersUserRoute extends Route {
  @service declare store: StoreService;

  async model(params: { user_id: string | number }) {
    const cachedUser = this.store.peekRecord('user', params.user_id);
    const la =
      cachedUser || (await this.store.findRecord('user', params.user_id));
    const x = la.getProperties();
    return la;
  }
}

export type AuthUsersUserRouteModel = ModelFrom<AuthUsersUserRoute>;
