import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';

module('Unit | Controller | auth/blog-posts/blog-post/edit', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    const controller = this.owner.lookup(
      'controller:auth/blog-posts/blog-post/edit',
    );
    assert.ok(controller);
  });
});
