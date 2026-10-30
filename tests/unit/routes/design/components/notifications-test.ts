import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Route | design/components/notifications', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    const route = this.owner.lookup('route:design/components/notifications');
    assert.ok(route);
  });
});
