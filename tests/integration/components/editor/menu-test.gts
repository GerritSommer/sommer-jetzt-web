import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Menu from '../../../../app/components/editor/menu';

const noop = () => {};

module('Integration | Component | editor/menu', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(<template><Menu @editorAction={{noop}} /></template>);

    assert.dom().hasText('');
  });
});
