import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | table/body/td', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders block content', async function (assert) {
    await render(hbs`
      <Table::Body::Td>
        template block text
      </Table::Body::Td>
    `);

    assert.dom().hasText('template block text');
  });
});
