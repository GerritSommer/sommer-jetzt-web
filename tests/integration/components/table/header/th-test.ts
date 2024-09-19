import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | table/header/th', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders block content', async function (assert) {
    await render(hbs`
      <Table::Header::Th>
        template block text
      </Table::Header::Th>
    `);

    assert.dom().hasText('template block text');
  });
});
