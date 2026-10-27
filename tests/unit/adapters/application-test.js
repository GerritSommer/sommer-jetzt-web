import { module, test } from 'qunit';

import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Adapter | application', function (hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function (assert) {
    let adapter = this.owner.lookup('adapter:application');
    assert.ok(adapter);
  });

  test('headers reflect rotated CSRF cookies', function (assert) {
    const adapter = this.owner.lookup('adapter:application');
    try {
      document.cookie = 'CSRF-TOKEN=before-login; path=/';
      adapter.ajaxOptions('/api/users', 'POST', {});
      assert.strictEqual(adapter.headers['X-CSRF-Token'], 'before-login');
      document.cookie = 'CSRF-TOKEN=after-login; path=/';
      adapter.ajaxOptions('/api/users', 'POST', {});
      assert.strictEqual(adapter.headers['X-CSRF-Token'], 'after-login');
    } finally {
      document.cookie = 'CSRF-TOKEN=; Max-Age=0; path=/';
    }
  });

  test('safe reads include cookies without headers that force a preflight', function (assert) {
    const adapter = this.owner.lookup('adapter:application');
    try {
      document.cookie = 'CSRF-TOKEN=read-token; path=/';
      adapter.ajaxOptions('/api/users', 'POST', {});
      const options = adapter.ajaxOptions('/api/users', 'GET', {});
      assert.strictEqual(options.credentials, 'include');
      assert.strictEqual(options.mode, 'cors');
      assert.strictEqual(options.headers.Accept, 'application/vnd.api+json');
      assert.strictEqual(options.headers['X-CSRF-Token'], undefined);
      assert.strictEqual(options.headers['Content-Type'], undefined);
      assert.strictEqual(options.headers['content-type'], undefined);
      const head = adapter.ajaxOptions('/api/users', 'HEAD', {});
      assert.strictEqual(head.headers['X-CSRF-Token'], undefined);
    } finally {
      document.cookie = 'CSRF-TOKEN=; Max-Age=0; path=/';
    }
  });
});
