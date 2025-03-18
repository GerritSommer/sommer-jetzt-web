import { module, test } from 'qunit';

import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Transform | number', function (hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function (assert) {
    let transform = this.owner.lookup('transform:number');
    assert.ok(transform);
  });
});
