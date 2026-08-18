import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Main from '../../../../app/components/layout/main';

module('Integration | Component | layout/main', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders the block content', async function (assert) {
    await render(
      <template>
        <Main>
          template block text
        </Main>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
