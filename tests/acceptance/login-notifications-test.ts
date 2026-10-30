import { module, test } from 'qunit';
import { click, fillIn, visit } from '@ember/test-helpers';
import { setupApplicationTest } from 'ember-ui/tests/helpers';
import type LoginIndexController from 'ember-ui/controllers/login/index';

module('Acceptance | login notifications', function (hooks) {
  setupApplicationTest(hooks);
  let originalFetch: typeof fetch;

  hooks.beforeEach(function () {
    originalFetch = globalThis.fetch;
    globalThis.fetch = () =>
      Promise.resolve(new Response('{}', { status: 401 }));
  });

  hooks.afterEach(function () {
    globalThis.fetch = originalFetch;
  });

  test('a failed login shows a dismissible error and allows retrying', async function (assert) {
    await visit('/login');
    await fillIn('#name', 'test-user');
    await fillIn('#password', 'incorrect-test-password');
    await click('button[type="submit"]');

    assert
      .dom('[data-notification-type="error"]')
      .includesText('Unable to sign in.');
    const controller = this.owner.lookup(
      'controller:login/index',
    ) as LoginIndexController;
    assert.false(controller.isAuthenticating);
    assert.false(this.owner.lookup('service:session').isAuthenticated);
    assert
      .dom('[data-test-notifications]')
      .doesNotIncludeText('incorrect-test-password');

    await click('[data-test-notification-dismiss]');
    assert.dom('[data-test-notification]').doesNotExist();
    await click('button[type="submit"]');
    assert.dom('[data-notification-type="error"]').exists();
  });
});
