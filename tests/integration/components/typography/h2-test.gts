import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import H2 from '../../../../app/components/typography/h2';

module('Integration | Component | typography/h2', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <H2>
          template block text
        </H2>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
