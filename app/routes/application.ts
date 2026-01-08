import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type SessionService from 'ember-simple-auth/services/session';
import type ThemeService from '../services/theme';

export default class ApplicationRoute extends Route {
  @service declare session: SessionService<object>;
  @service declare theme: ThemeService;

  async beforeModel() {
    await this.session.setup();
  }
}
