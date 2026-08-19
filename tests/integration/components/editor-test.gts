import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Editor from '../../../app/components/editor';

const noop = () => {};
const emptyImages: unknown[] = [];

module('Integration | Component | editor', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <Editor @onSave={{noop}} @content="" @images={{emptyImages}} />
      </template>,
    );

    assert.dom().hasText('');
  });
});
