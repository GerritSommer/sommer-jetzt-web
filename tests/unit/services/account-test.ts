import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import { API_BASE_URL } from 'ember-ui/utils/api';
import {
  captureCsrfToken,
  clearCsrfToken,
  csrfHeaders,
} from 'ember-ui/utils/csrf';

module('Unit | Service | account', function (hooks) {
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

  test('sends credentials and fresh CSRF headers and captures a rotated token', async function (assert) {
    captureCsrfToken(
      new Response(null, { headers: { 'X-CSRF-Token': 'initial-token' } }),
    );
    globalThis.fetch = (input, options) => {
      assert.strictEqual(input, `${API_BASE_URL}/users/change_password`);
      assert.strictEqual(options?.method, 'POST');
      assert.strictEqual(options?.credentials, 'include');
      assert.strictEqual(
        new Headers(options?.headers).get('X-CSRF-Token'),
        'initial-token',
      );
      assert.deepEqual(
        JSON.parse(typeof options?.body === 'string' ? options.body : '{}'),
        {
          data: {
            type: 'user',
            attributes: {
              current_password: 'old-password',
              password: 'a-new-strong-password',
            },
          },
        },
      );
      return Promise.resolve(
        new Response('{"status":"ok"}', {
          headers: { 'X-CSRF-Token': 'rotated-token' },
        }),
      );
    };
    await this.owner
      .lookup('service:account')
      .changePassword('old-password', 'a-new-strong-password');
    assert.strictEqual(csrfHeaders()['X-CSRF-Token'], 'rotated-token');
  });

  test('reports server validation and expired-session errors', async function (assert) {
    const service = this.owner.lookup('service:account');
    globalThis.fetch = () =>
      Promise.resolve(
        new Response(
          JSON.stringify({
            errors: [{ title: 'Current password is incorrect' }],
          }),
          { status: 422 },
        ),
      );
    await assert.rejects(
      service.changePassword('wrong', 'a-new-strong-password'),
      /Current password is incorrect/,
    );
    globalThis.fetch = () =>
      Promise.resolve(
        new Response(
          JSON.stringify({ errors: [{ detail: 'Password is too short' }] }),
          { status: 422 },
        ),
      );
    await assert.rejects(
      service.changePassword('old-password', 'short'),
      /Password is too short/,
    );
    globalThis.fetch = () =>
      Promise.resolve(new Response(null, { status: 401 }));
    await assert.rejects(
      service.changePassword('old-password', 'a-new-strong-password'),
      /session expired/,
    );
  });

  test('handles network failures and non-JSON errors without exposing internal details', async function (assert) {
    const service = this.owner.lookup('service:account');
    globalThis.fetch = () =>
      Promise.reject(new Error('internal network details'));
    await assert.rejects(
      service.changePassword('old-password', 'a-new-strong-password'),
      /Unable to reach the server/,
    );
    globalThis.fetch = () =>
      Promise.resolve(new Response('<h1>Proxy error</h1>', { status: 502 }));
    await assert.rejects(
      service.changePassword('old-password', 'a-new-strong-password'),
      /Unable to change your password/,
    );
  });
});
