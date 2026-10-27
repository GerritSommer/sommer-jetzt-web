import { module, test } from 'qunit';
import { setupApplicationTest } from 'ember-ui/tests/helpers';
import { authenticateSession } from 'ember-simple-auth/test-support';
import { visit, click, fillIn, currentURL } from '@ember/test-helpers';
import { clearCsrfToken } from 'ember-ui/utils/csrf';
import type { CompatStore } from '@ember-data/legacy-compat';
import type UserModel from 'ember-ui/models/user';

module('Acceptance | change password', function (hooks) {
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

  test('changes the signed-in user password from their profile', async function (assert) {
    const user = {
      type: 'user' as const,
      id: '1',
      attributes: { name: 'Test user', role: 'guest', avatar: { url: '' } },
    };
    let submission: RequestInit | undefined;
    globalThis.fetch = (input, options) => {
      const url =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      const path = new URL(url, window.location.origin).pathname;
      if (path.endsWith('/users/change_password')) {
        submission = options;
        return Promise.resolve(
          new Response('{"status":"ok"}', {
            headers: {
              'Content-Type': 'application/json',
              'X-CSRF-Token': 'rotated-token',
            },
          }),
        );
      }
      return Promise.resolve(
        new Response(
          JSON.stringify({ data: path.endsWith('/sessions') ? user : [user] }),
          {
            headers: { 'Content-Type': 'application/vnd.api+json' },
          },
        ),
      );
    };
    const store = this.owner.lookup('service:store') as CompatStore;
    store.push({ data: user });
    const record = store.peekRecord<UserModel>('user', '1');
    if (!record) throw new Error('Expected test user');
    this.owner.lookup('service:current').user = record;
    await authenticateSession({});
    await visit('/private/users/1');
    await click('[data-test-open-change-password]');
    await fillIn('[data-test-current-password]', 'my-current-password');
    await fillIn('[data-test-new-password]', 'a-new-strong-password');
    await fillIn('[data-test-password-confirmation]', 'a-new-strong-password');
    await click('[data-test-submit-password]');
    assert.strictEqual(submission?.method, 'POST');
    assert.deepEqual(
      JSON.parse(typeof submission?.body === 'string' ? submission.body : '{}'),
      {
        data: {
          type: 'user',
          attributes: {
            current_password: 'my-current-password',
            password: 'a-new-strong-password',
          },
        },
      },
    );
    assert.dom('[data-test-password-success]').includesText('Password changed');
    assert.strictEqual(currentURL(), '/private/users/1');
  });
});
