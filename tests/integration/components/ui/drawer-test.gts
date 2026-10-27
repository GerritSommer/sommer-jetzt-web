import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { click, render } from '@ember/test-helpers';
import Drawer from 'ember-ui/components/ui/drawer';

module('Integration | Component | ui/drawer', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders yielded content in a popover drawer', async function (assert) {
    await render(
      <template>
        <Drawer>
          template block text
        </Drawer>
      </template>,
    );

    assert.dom('[data-test-drawer-trigger]').hasText('Open drawer');
    assert.dom('[data-test-drawer]').exists();
    assert
      .dom('[data-test-drawer]')
      .hasText("it's just a drawer™ template block text");
  });

  test('it opens from the trigger', async function (assert) {
    await render(<template><Drawer /></template>);

    await click('[data-test-drawer-trigger]');

    assert.dom('[data-test-drawer]').hasAttribute('popover', 'auto');
  });
});
