import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Route | auth/blog-posts', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    let route = this.owner.lookup('route:auth/blog-posts');
    assert.ok(route);
  });
});
