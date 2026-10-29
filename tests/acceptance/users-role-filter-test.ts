import { module, test } from 'qunit';
import { setupApplicationTest } from 'ember-ui/tests/helpers';
import { authenticateSession } from 'ember-simple-auth/test-support';
import { click, currentURL, findAll, visit } from '@ember/test-helpers';

module('Acceptance | users role filter', function (hooks) {
  setupApplicationTest(hooks);
  let originalFetch: typeof fetch;
  let requests: URL[];

  hooks.beforeEach(function () {
    originalFetch = globalThis.fetch;
    requests = [];
    globalThis.fetch = (input) => {
      const url = new URL(input instanceof Request ? input.url : String(input));
      requests.push(url);
      return Promise.resolve(
        new Response(
          JSON.stringify({
            data: [],
            meta: {
              pagination: {
                current: Number(url.searchParams.get('page[number]') || 1),
                per_page: 10,
                records: 0,
              },
              sort: { direction: 'desc', property: 'name' },
            },
          }),
          { headers: { 'Content-Type': 'application/vnd.api+json' } },
        ),
      );
    };
  });

  hooks.afterEach(function () {
    globalThis.fetch = originalFetch;
  });

  test('role links filter correctly, update the active state, and reset pagination', async function (assert) {
    await authenticateSession({});
    await visit('/private/users?role=admin&number=3&search=alex');

    const options = '[data-test-users-role-options]';
    assert.dom(`${options} .is-active`).hasText('admin');

    for (const role of ['owner', 'guest', '']) {
      await click('[data-test-dropdown-menu-trigger]');
      const link = findAll(`${options} a`).find(
        (element) => element.textContent?.trim() === (role || 'all'),
      );
      if (!link) throw new Error(`Missing role link: ${role || 'all'}`);
      await click(link);

      const url = new URL(currentURL(), 'https://localhost');
      const selectedRole = url.searchParams.get('role') ?? '';
      const selectedPage = url.searchParams.get('number') ?? '1';
      const expectedRoleFilter = role || null;
      assert.strictEqual(selectedRole, role);
      assert.strictEqual(selectedPage, '1');
      assert.dom(`${options} .is-active`).hasText(role || 'all');
      const request = requests.at(-1);
      assert.strictEqual(
        request?.searchParams.get('filter[role_eq]'),
        expectedRoleFilter,
      );
      assert.strictEqual(
        request?.searchParams.get('filter[name_i_cont]'),
        'alex',
      );
      if (
        document.querySelector('[data-test-dropdown-menu-content]:popover-open')
      ) {
        await click('[data-test-dropdown-menu-trigger]');
      }
    }
  });
});
