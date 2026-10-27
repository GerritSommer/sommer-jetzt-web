import { module, test } from 'qunit';
import { setupApplicationTest } from 'ember-ui/tests/helpers';
import { visit, click, fillIn, currentURL } from '@ember/test-helpers';
import { clearCsrfToken } from 'ember-ui/utils/csrf';

module('Acceptance | session redirect', function (hooks) {
  setupApplicationTest(hooks);
  let originalFetch: typeof fetch;

  hooks.beforeEach(function () {
    originalFetch = globalThis.fetch;
    clearCsrfToken();
  });

  hooks.afterEach(function () {
    globalThis.fetch = originalFetch;
    clearCsrfToken();
  });

  test('login returns to the requested private page and stays there', async function (assert) {
    const user = {
      type: 'user',
      id: '1',
      attributes: { name: 'test-user', role: 'guest', avatar: { url: '' } },
    };
    let signedIn = false;
    let usersRequest: RequestInit | undefined;
    globalThis.fetch = (input, options) => {
      const url =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      const path = new URL(url, window.location.origin).pathname;
      const headers = {
        'Content-Type': 'application/vnd.api+json',
        'X-CSRF-Token': 'test-csrf-token',
      };
      if (path.endsWith('/sessions')) {
        if (options?.method === 'POST') signedIn = true;
        return Promise.resolve(
          new Response(
            JSON.stringify(
              signedIn
                ? { data: user }
                : { errors: [{ title: 'Please log in' }] },
            ),
            { status: signedIn ? 200 : 401, headers },
          ),
        );
      }
      if (path.endsWith('/users')) usersRequest = options;
      return Promise.resolve(
        new Response(JSON.stringify({ data: [user] }), { headers }),
      );
    };

    await visit('/private/users/1');
    assert.strictEqual(currentURL(), '/login');
    await fillIn('#name', 'test-user');
    await fillIn('#password', 'a-strong-test-password');
    await click('button[type="submit"]');

    assert.true(this.owner.lookup('service:session').isAuthenticated);
    assert.strictEqual(usersRequest?.credentials, 'include');
    assert.false(new Headers(usersRequest?.headers).has('X-CSRF-Token'));
    assert.strictEqual(currentURL(), '/private/users/1');
    assert.dom('h2').hasText('test-user');
  });
});
