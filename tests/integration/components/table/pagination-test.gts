import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import type { DataArrayMeta } from 'global';
import type { TestContext } from '@ember/test-helpers';
import Pagination from '../../../../app/components/table/pagination';

interface Context extends TestContext {
  meta: DataArrayMeta;
}

module('Integration | Component | table/pagination', function (hooks) {
  setupRenderingTest(hooks);

  test('it shows the page summary and action buttons', async function (this: Context, assert) {
    this.meta = {
      page: {
        number: 1,
        size: 10,
        itemsCount: 100,
        pagesCount: 10,
      },
      sort: {
        property: 'sort-property',
        direction: 'ASC',
      },
    };

    await render<Context>(
      <template><Pagination @meta={{this.meta}} /></template>,
    );

    assert.dom('[data-test-table-pagination-settings]').exists();
    assert.dom('[data-test-table-pagination-navigation]').exists();

    assert
      .dom('[data-test-table-pagination-settings-summary]')
      .hasText(
        `${this.meta.page.number} - ${this.meta.page.size} of ${this.meta.page.itemsCount} items`,
      );
    assert
      .dom('[data-test-table-pagination-settings-size-input]')
      .hasValue(this.meta.page.size.toString());

    assert
      .dom('[data-test-table-pagination-navigation="previous-page"]')
      .hasClass('disabled');

    assert
      .dom('[data-test-table-pagination-navigation="page"]')
      .exists({ count: 10 })
      .doesNotHaveClass('disabled');

    assert
      .dom('[data-test-table-pagination-navigation="next-page"]')
      .doesNotHaveClass('disabled');
  });
});
