import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import type AuthUsersRoute from 'ember-ui/routes/auth/users';

module('Unit | Route | auth/users', function (hooks) {
  setupTest(hooks);
  let originalFetch: typeof fetch;
  let requestedUrls: URL[];

  hooks.beforeEach(function () {
    originalFetch = globalThis.fetch;
    requestedUrls = [];
    globalThis.fetch = (input) => {
      const url = input instanceof Request ? input.url : String(input);
      requestedUrls.push(new URL(url));
      return Promise.resolve(
        new Response(JSON.stringify({ data: [] }), {
          headers: { 'Content-Type': 'application/vnd.api+json' },
        }),
      );
    };
  });

  hooks.afterEach(function () {
    globalThis.fetch = originalFetch;
  });

  test('it exists', function (assert) {
    const route = this.owner.lookup('route:auth/users') as AuthUsersRoute;
    assert.ok(route);
  });

  test('filters each supported role together with the name search', async function (assert) {
    const route = this.owner.lookup('route:auth/users') as AuthUsersRoute;

    for (const role of ['admin', 'guest', 'owner']) {
      await route.model({ role, search: 'alex' });

      const params = requestedUrls.at(-1)?.searchParams;
      assert.strictEqual(params?.get('filter[role_eq]'), role);
      assert.strictEqual(params?.get('filter[name_i_cont]'), 'alex');
    }
  });

  test('omits unsupported or empty roles and preserves the name search', async function (assert) {
    const route = this.owner.lookup('route:auth/users') as AuthUsersRoute;

    for (const role of ['', 'unknown', undefined]) {
      await route.model({ role, search: 'alex' });

      const params = requestedUrls.at(-1)?.searchParams;
      assert.false(params?.has('filter[role_eq]'));
      assert.strictEqual(params?.get('filter[name_i_cont]'), 'alex');
    }
  });
});
