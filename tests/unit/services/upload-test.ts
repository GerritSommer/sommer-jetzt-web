import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Service | upload', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    const service = this.owner.lookup('service:upload');
    assert.ok(service);
  });
});
