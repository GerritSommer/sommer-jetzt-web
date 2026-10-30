import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import { waitUntil } from '@ember/test-helpers';

module('Unit | Service | notifications', function (hooks) {
  setupTest(hooks);

  test('errors and warnings persist while info uses the configurable default timeout', async function (assert) {
    const notifications = this.owner.lookup('service:notifications');
    notifications.defaultTimeout = 10;
    const error = notifications.error('Unable to save');
    const warning = notifications.warning('Changes have not been saved');
    notifications.info('Saved');

    await waitUntil(() => notifications.notifications.length === 2);

    assert.deepEqual(notifications.notifications, [error, warning]);
  });

  test('timeouts can be configured for each notification or disabled', async function (assert) {
    const notifications = this.owner.lookup('service:notifications');
    notifications.error('Temporary error', { timeout: 10 });
    const info = notifications.info('Read before continuing', {
      timeout: null,
    });
    const warning = notifications.warning('Needs attention', { timeout: 0 });

    await waitUntil(() => notifications.notifications.length === 2);

    assert.deepEqual(notifications.notifications, [info, warning]);
  });

  test('individual dismissal and dismiss all leave later notifications intact', async function (assert) {
    const notifications = this.owner.lookup('service:notifications');
    const first = notifications.info('First', { timeout: 10 });
    const second = notifications.error('Second');
    notifications.dismiss(first.id);
    assert.deepEqual(notifications.notifications, [second]);

    notifications.dismissAll();
    const next = notifications.info('Next', { timeout: null });
    await new Promise((resolve) => setTimeout(resolve, 30));

    assert.deepEqual(notifications.notifications, [next]);
    assert.notStrictEqual(next.id, first.id);
  });

  test('invalid timeout values do not add notifications', function (assert) {
    const notifications = this.owner.lookup('service:notifications');
    for (const timeout of [-1, Infinity, NaN, 2147483648]) {
      assert.throws(
        () => notifications.info('Invalid', { timeout }),
        RangeError,
      );
    }
    assert.strictEqual(notifications.notifications.length, 0);
  });
});
