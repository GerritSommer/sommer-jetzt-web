import { module, test } from 'qunit';
import { click, settled, visit } from '@ember/test-helpers';
import { authenticateSession } from 'ember-simple-auth/test-support';
import { query } from '@ember-data/legacy-compat/builders';
import { setupApplicationTest } from 'ember-ui/tests/helpers';
import type UserModel from 'ember-ui/models/user';

module('Acceptance | session expiry notifications', function (hooks) {
  setupApplicationTest(hooks);
  let originalFetch: typeof fetch;
  let status: number;

  hooks.beforeEach(function () {
    originalFetch = globalThis.fetch;
    status = 200;
    globalThis.fetch = () =>
      Promise.resolve(
        new Response(
          JSON.stringify(
            status === 200
              ? {
                  data: [],
                  meta: {
                    pagination: { current: 1, per_page: 10, records: 0 },
                    sort: { direction: 'desc', property: 'name' },
                  },
                }
              : { errors: [{ title: 'Request failed' }] },
          ),
          {
            status,
            headers: { 'Content-Type': 'application/vnd.api+json' },
          },
        ),
      );
  });

  hooks.afterEach(function () {
    globalThis.fetch = originalFetch;
  });

  test('concurrent expired requests show one persistent error and requests still reject', async function (assert) {
    await authenticateSession({});
    await visit('/private/users');
    status = 401;
    const store = this.owner.lookup('service:store');
    const responses = await Promise.allSettled([
      store.request(
        query<UserModel>('user', { page: { number: 2, size: 10 } }),
      ),
      store.request(
        query<UserModel>('user', { page: { number: 3, size: 10 } }),
      ),
    ]);
    await settled();

    assert.deepEqual(
      responses.map((response) => response.status),
      ['rejected', 'rejected'],
    );
    assert.dom('[data-test-notification]').exists({ count: 1 });
    assert
      .dom('[data-notification-type="error"]')
      .includesText('Your session has expired. Please sign in again.');

    await assert.rejects(
      this.owner
        .lookup('service:account')
        .changePassword('old', 'new-password'),
      /Your session expired/,
    );
    await this.owner
      .lookup('service:upload')
      .upload(new FormData(), 'users/1/upload');
    await settled();
    assert.dom('[data-test-notification]').exists({ count: 1 });

    await click('[data-test-notification-dismiss]');
    assert.dom('[data-test-notification]').doesNotExist();
    await assert.rejects(store.request(query<UserModel>('user', {})));
    await settled();
    assert.dom('[data-test-notification]').exists({ count: 1 });
  });

  test('signing in again clears the expired message and allows a later expiry notification', async function (assert) {
    await authenticateSession({});
    await visit('/private/users');
    const store = this.owner.lookup('service:store');
    status = 401;
    await assert.rejects(store.request(query<UserModel>('user', {})));
    await settled();
    assert.dom('[data-test-notification]').exists({ count: 1 });

    status = 200;
    await authenticateSession({});
    assert.dom('[data-test-notification]').doesNotExist();

    status = 401;
    await assert.rejects(store.request(query<UserModel>('user', {})));
    await settled();
    assert.dom('[data-test-notification]').exists({ count: 1 });
  });

  test('permission errors do not claim that the session expired', async function (assert) {
    await authenticateSession({});
    await visit('/private/users');
    status = 403;

    await assert.rejects(
      this.owner.lookup('service:store').request(query<UserModel>('user', {})),
    );
    await settled();

    assert.dom('[data-test-notification]').doesNotExist();
  });

  test('the expiry error stays visible when a route refresh fails', async function (assert) {
    await authenticateSession({});
    await visit('/private/users');
    status = 401;

    await assert.rejects(
      Promise.resolve(
        this.owner.lookup('service:router').transitionTo({
          queryParams: { number: 2 },
        }),
      ),
    );
    await settled();

    assert
      .dom('[data-notification-type="error"]')
      .includesText('Your session has expired. Please sign in again.');
  });
});
