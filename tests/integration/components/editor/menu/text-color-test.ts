import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | editor/menu/text-color', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<Editor::Menu::TextColor />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <Editor::Menu::TextColor>
        template block text
      </Editor::Menu::TextColor>
    `);

    assert.dom().hasText('template block text');
  });
});
