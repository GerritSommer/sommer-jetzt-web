import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type SessionService from '../../services/session';
import type Transition from '@ember/routing/transition';

export default class LoginIndexRoute extends Route {
  @service declare session: SessionService;

  beforeModel() {
    this.session.prohibitAuthentication('application');
  }
}
