import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';
import { click } from '@ember/test-helpers';

module('Integration | Component | dropdown', function (hooks) {
  setupRenderingTest(hooks);

  test('The dropdown opens when the trigger is clicked', async function (assert) {
    await render(hbs`
      <Dropdown>
        <:trigger as |DropdownTrigger|>
          <DropdownTrigger>
            <button type="button" class="text-dropdown-trigger">
              trigger button
            </button>
          </DropdownTrigger>
        </:trigger>
        <:content as |DropdownContent|>
          <DropdownContent>
            <ul class="text-dropdown-content">
              <li>dropdown content</li>
            </ul>
          </DropdownContent>
        </:content>
      </Dropdown>
    `);
    assert.dom('.text-dropdown-trigger').hasText('trigger button');

    await click('.text-dropdown-trigger');

    assert.dom('.text-dropdown-content').hasText('dropdown content');
  });
});
