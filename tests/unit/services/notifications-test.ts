import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import { waitUntil } from '@ember/test-helpers';

module('Unit | Service | notifications', function (hooks) {
  setupTest(hooks);

  test('all types use the configurable default timeout', async function (assert) {
    const notifications = this.owner.lookup('service:notifications');
    notifications.defaultTimeout = 10;
    notifications.error('Unable to save');
    notifications.warning('Changes have not been saved');
    notifications.info('Saved');
    notifications.add('info', 'Added directly');

    await waitUntil(() => notifications.notifications.length === 0);

    assert.deepEqual(notifications.notifications, []);
  });

  test('timeouts can be configured for each notification or disabled', async function (assert) {
    const notifications = this.owner.lookup('service:notifications');
    notifications.defaultTimeout = 10;
    notifications.error('Temporary error', { timeout: 10 });
    notifications.info('Explicit auto-dismiss', { autoDismiss: true });
    notifications.info('Zero delay', { timeout: 0 });
    const info = notifications.info('Read before continuing', {
      autoDismiss: false,
    });
    const warning = notifications.warning('Needs attention', {
      autoDismiss: false,
      timeout: 1,
    });
    const error = notifications.error('Needs action', { autoDismiss: false });
    const direct = notifications.add('info', 'Added directly', {
      autoDismiss: false,
    });

    await waitUntil(() => notifications.notifications.length === 4);
    await new Promise((resolve) => setTimeout(resolve, 30));

    assert.deepEqual(notifications.notifications, [
      info,
      warning,
      error,
      direct,
    ]);
    notifications.dismiss(info.id);
    assert.deepEqual(notifications.notifications, [warning, error, direct]);
    notifications.dismissAll();
    assert.deepEqual(notifications.notifications, []);
  });

  test('individual dismissal and dismiss all leave later notifications intact', async function (assert) {
    const notifications = this.owner.lookup('service:notifications');
    const first = notifications.info('First', { timeout: 10 });
    const second = notifications.error('Second');
    notifications.dismiss(first.id);
    assert.deepEqual(notifications.notifications, [second]);

    notifications.dismissAll();
    const next = notifications.info('Next', { autoDismiss: false });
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
