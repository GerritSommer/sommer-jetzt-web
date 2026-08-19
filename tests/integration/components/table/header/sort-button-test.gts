import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hash } from '@ember/helper';
import SortButton from '../../../../../app/components/table/header/sort-button';

module('Integration | Component | table/header/sort-button', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <SortButton
          @property="name"
          @sort={{hash property="name" direction="asc"}}
        />
      </template>,
    );

    assert.dom().hasText('up sort name descending');
  });
});
