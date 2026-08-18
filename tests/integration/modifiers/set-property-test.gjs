import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import setProperty from '../../../app/modifiers/set-property';

module('Integration | Modifier | set-property', function (hooks) {
  setupRenderingTest(hooks);

  // Replace this with your real tests.
  test('it renders', async function (assert) {
    await render(
      <template>
        <div {{setProperty}}></div>
      </template>,
    );

    assert.ok(true);
  });
});
