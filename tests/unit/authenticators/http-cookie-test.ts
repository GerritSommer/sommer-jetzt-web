import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import { clearCsrfToken } from 'ember-ui/utils/csrf';
import HttpCookieAuthenticator from 'ember-ui/authenticators/http-cookie';
import type BaseStore from 'ember-simple-auth/session-stores/base';

module('Unit | Authenticator | http-cookie', function (hooks) {
  setupTest(hooks);
  let originalFetch: typeof fetch;

  hooks.beforeEach(function () {
    originalFetch = globalThis.fetch;
    clearCsrfToken();
    document.cookie = 'CSRF-TOKEN=; Max-Age=0; path=/';
  });

  hooks.afterEach(function () {
    globalThis.fetch = originalFetch;
    clearCsrfToken();
    document.cookie = 'CSRF-TOKEN=; Max-Age=0; path=/';
  });

  test('restores sessions saved with the previous authenticator name', async function (assert) {
    globalThis.fetch = () =>
      Promise.resolve(
        new Response(
          JSON.stringify({
            data: {
              type: 'user',
              id: '1',
              attributes: { name: 'test-user', role: 'guest' },
            },
          }),
        ),
      );
    const session = this.owner.lookup('service:session');
    await (session.store as BaseStore).persist({
      authenticated: { authenticator: 'authenticator:http-cookie' },
    });

    await session.setup();

    assert.true(session.isAuthenticated);
    assert.strictEqual(this.owner.lookup('service:current').user?.id, '1');
  });

  test('bootstrap and restoration avoid preflights while login and logout keep CSRF protection', async function (assert) {
    const requests: RequestInit[] = [];
    const user = {
      data: {
        type: 'user',
        id: '1',
        attributes: { name: 'test-user', role: 'guest' },
      },
    };
    globalThis.fetch = (_input, options = {}) => {
      requests.push(options);
      return Promise.resolve(
        new Response(JSON.stringify(user), {
          headers: {
            'Content-Type': 'application/vnd.api+json',
            'X-CSRF-Token': 'fresh-token',
          },
        }),
      );
    };
    const authenticator = new HttpCookieAuthenticator(this.owner);
    await authenticator.authenticate({
      name: 'test-user',
      password: 'test-password',
    });
    await authenticator.restore();
    await authenticator.invalidate();

    assert.deepEqual(
      requests.map((request) => request.method),
      ['GET', 'POST', 'GET', 'DELETE'],
    );
    const bootstrap = new Headers(requests[0]?.headers);
    assert.false(bootstrap.has('X-CSRF-Token'));
    assert.false(bootstrap.has('Content-Type'));
    assert.strictEqual(requests[0]?.credentials, 'include');
    const login = new Headers(requests[1]?.headers);
    assert.strictEqual(login.get('X-CSRF-Token'), 'fresh-token');
    assert.strictEqual(login.get('Content-Type'), 'application/vnd.api+json');
    assert.false(new Headers(requests[2]?.headers).has('X-CSRF-Token'));
    assert.strictEqual(
      new Headers(requests[3]?.headers).get('X-CSRF-Token'),
      'fresh-token',
    );
  });
});
