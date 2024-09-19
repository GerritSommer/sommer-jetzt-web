import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | layout/main', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders the block content', async function (assert) {
    await render(hbs`
      <Layout::Main>
        template block text
      </Layout::Main>
    `);

    assert.dom().hasText('template block text');
  });
});
