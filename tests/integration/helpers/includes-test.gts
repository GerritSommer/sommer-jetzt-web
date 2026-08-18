import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import includes from '../../../app/helpers/includes';

module('Integration | Helper | includes', function (hooks) {
  setupRenderingTest(hooks);

  // TODO: Replace this with your real tests.
  test('it renders', async function (assert) {
    this.set('inputValue', '1234');

    await render(<template>{{includes this.inputValue}}</template>);

    assert.dom().hasText('1234');
  });
});
