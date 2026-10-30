import type Owner from '@ember/owner';
import { service } from '@ember/service';
import { isTesting } from '@embroider/macros';
import Configuration from 'ember-simple-auth/configuration';
import ESASessionService from 'ember-simple-auth/services/session';
import type BaseAuthenticator from 'ember-simple-auth/authenticators/base';
import CookieAuthenticator from '../authenticators/http-cookie';
import AdaptiveStore from '../session-stores/application';
import type NotificationsService from './notifications';

export default class SessionService extends ESASessionService<object> {
  async authenticate(
    ...args: Parameters<ESASessionService<object>['authenticate']>
  ) {
    const result = await super.authenticate(...args);
    return result;
  }

  createConfiguration() {
    return Configuration.load({
      useResolver: false,
      rootURL: '/',
    });
  }

  createSessionStore(owner: Owner) {
    if (isTesting()) return super.createSessionStore(owner);
    return new AdaptiveStore(owner);
  }

  createAuthenticators(owner: Owner): BaseAuthenticator[] {
    return [new CookieAuthenticator(owner)];
  }

  private setupPromise?: ReturnType<ESASessionService<object>['setup']>;

  setup() {
    this.setupPromise ??= super.setup();
    return this.setupPromise;
  }
}

declare module '@ember/service' {
  interface Registry {
    session: SessionService;
  }
}
