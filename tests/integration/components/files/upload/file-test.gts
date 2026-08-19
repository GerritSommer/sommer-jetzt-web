import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import type { UploadFile } from 'ember-file-upload';
import File from '../../../../../app/components/files/upload/file';

module('Integration | Component | files/upload/file', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    const file = {
      name: 'image',
      extension: 'png',
      size: 1234,
      progress: 50,
    } as UploadFile;

    await render(<template><File @file={{file}} /></template>);

    assert.dom().hasText('image png 1234 50 %');
  });
});
