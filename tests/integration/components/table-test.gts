import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Table from '../../../app/components/table';

module('Integration | Component | table', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <Table>
          <:header>
            <tr><th>header</th></tr>
          </:header>
          <:body>
            <tr><td>body</td></tr>
          </:body>
          <:footer>
            <tfoot>
              <tr>
                <td>foot</td>
              </tr>
            </tfoot>
          </:footer>
        </Table>
      </template>,
    );

    assert.dom('table').exists();
    assert.dom('table thead tr th').exists('The table header is rendered');
    assert.dom('table tbody tr td').exists('The table body is rendered');
    assert.dom('table tfoot tr td').exists('The table footer is rendered');
  });
});
