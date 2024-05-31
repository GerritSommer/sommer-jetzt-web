import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | app/top-navigation/right', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<App::TopNavigation::Right />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <App::TopNavigation::Right>
        template block text
      </App::TopNavigation::Right>
    `);

    assert.dom().hasText('template block text');
  });
});
