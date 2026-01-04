import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Route | auth', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    const route = this.owner.lookup('route:auth');
    assert.ok(route);
  });
});
