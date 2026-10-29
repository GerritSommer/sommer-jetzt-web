import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { click, getRootElement, render } from '@ember/test-helpers';
import Menu from 'ember-ui/components/dropdown/menu';

module('Integration | Component | dropdown/menu', function (hooks) {
  setupRenderingTest(hooks);

  test('each menu opens below its own trigger without inline anchor styles', async function (assert) {
    await render(
      <template>
        <Menu />
        <Menu />
      </template>,
    );

    const triggers = getRootElement().querySelectorAll<HTMLButtonElement>(
      '[data-test-dropdown-menu-trigger]',
    );
    const popovers = getRootElement().querySelectorAll<HTMLDivElement>(
      '[data-test-dropdown-menu-content]',
    );
    assert.strictEqual(triggers.length, 2);

    for (const [index, trigger] of triggers.entries()) {
      const popover = popovers[index];
      if (!popover) throw new Error('Expected a popover for each trigger');

      assert.strictEqual(trigger.popoverTargetElement, popover);
      assert.false(trigger.hasAttribute('style'));
      assert.false(popover.hasAttribute('style'));

      await click(trigger);

      assert.true(popover.matches(':popover-open'));
      const triggerBounds = trigger.getBoundingClientRect();
      const popoverBounds = popover.getBoundingClientRect();
      assert.true(Math.abs(popoverBounds.left - triggerBounds.left) <= 1);
      assert.true(popoverBounds.top >= triggerBounds.bottom);

      await click(trigger);
      assert.false(popover.matches(':popover-open'));
    }
  });
});
