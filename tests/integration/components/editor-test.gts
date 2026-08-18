import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Editor from '../../../app/components/editor';

module('Integration | Component | editor', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Editor /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Editor>
          template block text
        </Editor>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
