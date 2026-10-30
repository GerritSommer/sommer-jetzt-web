import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import BaseAuthenticator from 'ember-simple-auth/authenticators/base';
import SessionService from 'ember-ui/services/session';
import type Owner from '@ember/owner';

class TestAuthenticator extends BaseAuthenticator {
  static id = 'test-session';

  authenticate() {
    return Promise.resolve({});
  }

  restore() {
    return Promise.reject(new Error('No session to restore'));
  }
}

class TestSessionService extends SessionService {
  createAuthenticators(owner: Owner) {
    return [new TestAuthenticator(owner)];
  }
}

module('Unit | Service | session', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    const service = this.owner.lookup('service:session');
    assert.ok(service);
  });

  test('an unauthenticated session does not show an expiry notification', function (assert) {
    this.owner.lookup('service:session').notifySessionExpired();

    assert.strictEqual(
      this.owner.lookup('service:notifications').notifications.length,
      0,
    );
  });

  test('re-entering application setup installs authentication redirects only once', async function (assert) {
    this.owner.register('service:session', TestSessionService);
    const session = this.owner.lookup('service:session');
    const redirects: string[] = [];
    session.handleAuthentication = (route: string) => {
      redirects.push(route);
    };

    await session.setup();
    await session.setup();
    await session.authenticate('authenticator:test-session');

    assert.true(session.isAuthenticated);
    assert.deepEqual(redirects, ['index']);
  });
});
