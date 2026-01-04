import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Route | auth/users/user/index', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    const route = this.owner.lookup('route:auth/users/user/index');
    assert.ok(route);
  });
});
