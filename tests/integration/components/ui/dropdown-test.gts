import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { click, render } from '@ember/test-helpers';
import Dropdown from 'ember-ui/components/ui/dropdown';

module('Integration | Component | ui/dropdown', function (hooks) {
  setupRenderingTest(hooks);

  test('only an explicit dismiss control closes the popover on an inside click', async function (assert) {
    await render(
      <template>
        <Dropdown @label="Open">
          <:menu as |popoverId|>
            <p data-test-dropdown-content>Dropdown content</p>
            <button
              type="button"
              popovertarget={{popoverId}}
              popovertargetaction="hide"
              data-test-dropdown-close
            >
              Close
            </button>
          </:menu>
        </Dropdown>
      </template>,
    );

    await click('button[popovertarget]:not([popovertargetaction])');
    await click('[data-test-dropdown-content]');
    assert.dom('menu:popover-open').exists();

    await click('[data-test-dropdown-close]');
    assert.dom('menu:popover-open').doesNotExist();
  });
});
