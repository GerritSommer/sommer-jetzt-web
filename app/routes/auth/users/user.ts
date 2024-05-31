import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '../../../services/store';

export default class AuthUsersUserRoute extends Route {
  @service declare store: StoreService;

  model(params: { user_id: string | number }) {
    const cachedUser = this.store.peekRecord('user', params.user_id);
    return cachedUser || this.store.findRecord('user', params.user_id);
  }
}
