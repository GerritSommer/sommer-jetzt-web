import { module, test } from 'qunit';

import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Transform | string', function (hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function (assert) {
    let transform = this.owner.lookup('transform:string');
    assert.ok(transform);
  });
});
