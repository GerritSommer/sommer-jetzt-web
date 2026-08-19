import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type SessionService from '../../services/session';

export default class LoginIndexRoute extends Route {
  @service declare session: SessionService;

  beforeModel() {
    this.session.prohibitAuthentication('application');
  }
}
