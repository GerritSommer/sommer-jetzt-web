import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | table/header/th', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<Table::Header::Th />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <Table::Header::Th>
        template block text
      </Table::Header::Th>
    `);

    assert.dom().hasText('template block text');
  });
});
