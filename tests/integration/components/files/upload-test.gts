import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Upload from '../../../../app/components/files/upload';

const noop = () => {};
const emptyImages: unknown[] = [];

module('Integration | Component | files/upload', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <Upload
          @toggleModal={{noop}}
          @images={{emptyImages}}
          @showModal={{false}}
          @onClose={{noop}}
        />
      </template>,
    );

    assert.dom().hasText('');
  });
});
