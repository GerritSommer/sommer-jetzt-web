import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import type { TestContext } from '@ember/test-helpers';
import includes from '../../../app/helpers/includes';

interface Context extends TestContext {
  inputValue: string[];
}

module('Integration | Helper | includes', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (this: Context, assert) {
    this.inputValue = ['1234'];

    await render<Context>(
      <template>{{includes this.inputValue "1234"}}</template>,
    );

    assert.dom().hasText('true');
  });
});
