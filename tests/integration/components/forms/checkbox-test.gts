import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Checkbox from '../../../../app/components/forms/checkbox';

const noop = () => {};

module('Integration | Component | forms/checkbox', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <Checkbox @isChecked={{false}} @onChange={{noop}} @label="Accept" />
      </template>,
    );

    assert.dom().hasText('Accept');
  });
});
