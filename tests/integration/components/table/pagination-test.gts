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
      pagination: {
        current: 1,
        perPage: 10,
        records: 100,
      },
      sort: {
        property: 'sort-property',
        direction: 'asc',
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
        `${this.meta.pagination.current} - ${this.meta.pagination.perPage} of ${this.meta.pagination.records} items`,
      );
    assert
      .dom('[data-test-table-pagination-settings-size-input]')
      .hasValue(this.meta.pagination.perPage.toString());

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
