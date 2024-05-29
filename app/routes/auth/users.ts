import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '../../services/store';

export default class AuthUsersRoute extends Route {
  @service declare store: StoreService;

  model() {
    return this.store.findAll('user');
  }
}
