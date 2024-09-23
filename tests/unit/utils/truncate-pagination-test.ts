import truncatePagination from 'ember-ui/utils/truncate-pagination';
import { module, test } from 'qunit';

module('Unit | Utility | truncate-pagination', function () {
  test('it truncates pages', function (assert) {
    const result = truncatePagination(10, 20);

    assert.deepEqual(result, [1, 0, 8, 9, 10, 11, 12, 0, 20]);
  });
});
