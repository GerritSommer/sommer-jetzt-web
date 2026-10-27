import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import {
  findRecord,
  query,
  saveRecord,
} from '@ember-data/legacy-compat/builders';
import type UserModel from 'ember-ui/models/user';
import type { DataArrayMeta } from 'global';
import { captureCsrfToken, clearCsrfToken } from 'ember-ui/utils/csrf';

module('Unit | Service | store', function (hooks) {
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
  });

  test('query requests preserve adapter parameters, credentials, and pagination metadata', async function (assert) {
    const requests: Request[] = [];
    globalThis.fetch = (input, options) => {
      requests.push(new Request(input, options));
      return Promise.resolve(
        new Response(
          JSON.stringify({
            data: [{ type: 'user', id: '1', attributes: { name: 'admin' } }],
            meta: { pagination: { current: 1, per_page: 10, records: 1 } },
          }),
          { headers: { 'Content-Type': 'application/vnd.api+json' } },
        ),
      );
    };
    const store = this.owner.lookup('service:store');
    const { content } = await store.request(
      query<UserModel>('user', {
        page: { number: 1, size: 10 },
        sort: { sortDirection: 'desc', sortProperty: 'name' },
        filter: { name_i_Cont: 'admin' },
      }),
    );

    assert.strictEqual(content[0]?.name, 'admin');
    const users = content as UserModel[] & {
      meta: Pick<DataArrayMeta, 'pagination'>;
    };
    assert.deepEqual(users.meta, {
      pagination: { current: 1, perPage: 10, records: 1 },
    });
    const request = requests[0];
    if (!request) throw new Error('Query did not issue a fetch request');
    const url = new URL(request.url);
    assert.strictEqual(url.pathname, '/api/users');
    assert.strictEqual(url.searchParams.get('page[number]'), '1');
    assert.strictEqual(url.searchParams.get('sort'), '-name');
    assert.strictEqual(url.searchParams.get('filter[name_i_cont]'), 'admin');
    assert.strictEqual(request.credentials, 'include');
    assert.false(request.headers.has('X-CSRF-Token'));
  });

  test('record requests load and save through the adapter with CSRF protection', async function (assert) {
    const requests: Request[] = [];
    globalThis.fetch = (input, options) => {
      const request = new Request(input, options);
      requests.push(request);
      return Promise.resolve(
        new Response(
          JSON.stringify({
            data: {
              type: 'user',
              id: '1',
              attributes: {
                name: request.method === 'PATCH' ? 'updated' : 'original',
                role: 'guest',
              },
            },
          }),
          { headers: { 'Content-Type': 'application/vnd.api+json' } },
        ),
      );
    };
    const store = this.owner.lookup('service:store');
    const { content: user } = await store.request(
      findRecord<UserModel>('user', '1'),
    );
    assert.strictEqual(user.name, 'original');

    captureCsrfToken(
      new Response(null, { headers: { 'X-CSRF-Token': 'fresh' } }),
    );
    user.name = 'updated';
    await store.request(saveRecord(user));

    assert.deepEqual(
      requests.map((request) => request.method),
      ['GET', 'PATCH'],
    );
    assert.false(requests[0]?.headers.has('X-CSRF-Token'));
    assert.strictEqual(requests[1]?.headers.get('X-CSRF-Token'), 'fresh');
    assert.strictEqual(requests[1]?.credentials, 'include');
    assert.strictEqual(user.name, 'updated');
    assert.false(user.hasDirtyAttributes);
  });
});
