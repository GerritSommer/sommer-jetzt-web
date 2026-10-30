import { module, test } from 'qunit';
import {
  click,
  getRootElement,
  render,
  settled,
  waitUntil,
} from '@ember/test-helpers';
import { renderSettled } from '@ember/renderer';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import Notifications from 'ember-ui/components/notifications';

module('Integration | Component | notifications', function (hooks) {
  setupRenderingTest(hooks);

  test('renders all types with accessible announcements and individual and bulk dismissal', async function (assert) {
    await render(<template><Notifications /></template>);
    assert.dom('[data-test-notifications-dismiss-all]').doesNotExist();

    const notifications = this.owner.lookup('service:notifications');
    const error = notifications.error('Unable to save');
    notifications.warning('Unsaved changes');
    notifications.info('A new version is available', { autoDismiss: false });
    await settled();

    assert.dom('[data-test-notification]').exists({ count: 3 });
    assert
      .dom('[data-notification-type="error"] [role="alert"]')
      .includesText('Unable to save');
    assert
      .dom('[data-notification-type="warning"] [role="status"]')
      .includesText('Unsaved changes');
    assert
      .dom('[data-notification-type="info"] [role="status"]')
      .includesText('A new version is available');
    assert.dom('[data-test-notifications-dismiss-all]').hasText('Dismiss all');

    await click(
      `[data-test-notification="${error.id}"] [data-test-notification-dismiss]`,
    );
    assert.dom('[data-test-notification]').exists({ count: 2 });
    await click('[data-test-notifications-dismiss-all]');
    assert.dom('[data-test-notification]').doesNotExist();
    assert.dom('[data-test-notifications-dismiss-all]').doesNotExist();
  });

  test('automatically removes expired notifications and escapes message content', async function (assert) {
    await render(<template><Notifications /></template>);
    const notifications = this.owner.lookup('service:notifications');
    notifications.error('<img src=x onerror="alert(1)">');
    notifications.info('Temporary message', { timeout: 30 });
    await settled();

    assert
      .dom('[data-notification-type="error"]')
      .includesText('<img src=x onerror="alert(1)">');
    assert.dom('[data-test-notifications] img').doesNotExist();
    await waitUntil(() => notifications.notifications.length === 1);
    await settled();
    assert.dom('[data-notification-type="info"]').doesNotExist();
    assert.dom('[data-notification-type="error"]').exists();
  });

  test('the stack and new items enter from above and individual dismissals exit to the right', async function (assert) {
    await render(<template><Notifications /></template>);
    const notifications = this.owner.lookup('service:notifications');
    const first = notifications.error('First');
    await renderSettled();

    const stack = getRootElement().querySelector<HTMLElement>(
      '[data-test-notifications]',
    );
    const firstItem = getRootElement().querySelector<HTMLElement>(
      `[data-test-notification="${first.id}"]`,
    );
    if (!stack || !firstItem)
      throw new Error('Expected the notification stack');
    const stackEntry = stack.getAnimations()[0]?.effect;
    const itemEntry = firstItem.getAnimations()[0]?.effect;
    if (
      !(stackEntry instanceof KeyframeEffect) ||
      !(itemEntry instanceof KeyframeEffect)
    ) {
      throw new Error('Expected entry animations');
    }
    assert.true(
      String(stackEntry.getKeyframes()[0]?.['transform']).includes(
        'translateY(-',
      ),
    );
    assert.true(
      String(itemEntry.getKeyframes()[0]?.['transform']).includes(
        'translateY(-',
      ),
    );
    await settled();

    notifications.warning('Second');
    await settled();
    notifications.dismiss(first.id);
    await renderSettled();
    assert.dom(`[data-test-notification="${first.id}"]`).exists();
    const itemExit = firstItem.getAnimations()[0]?.effect;
    if (!(itemExit instanceof KeyframeEffect))
      throw new Error('Expected an exit animation');
    assert.true(
      String(itemExit.getKeyframes().at(-1)?.['transform']).includes(
        'translateX(',
      ),
    );
    await settled();

    assert.dom(`[data-test-notification="${first.id}"]`).doesNotExist();
    assert.dom('[data-test-notification]').exists({ count: 1 });
  });

  test('adding a notification does not restart the stack or existing item animations', async function (assert) {
    await render(<template><Notifications /></template>);
    const notifications = this.owner.lookup('service:notifications');
    const first = notifications.error('First');
    await settled();

    const stack = getRootElement().querySelector<HTMLElement>(
      '[data-test-notifications]',
    );
    const firstItem = getRootElement().querySelector<HTMLElement>(
      `[data-test-notification="${first.id}"]`,
    );
    if (!stack || !firstItem)
      throw new Error('Expected existing notifications');
    const stackAnimation = stack.getAnimations()[0];
    const firstAnimation = firstItem.getAnimations()[0];
    assert.ok(stackAnimation);
    assert.ok(firstAnimation);

    const second = notifications.warning('Second');
    await renderSettled();

    assert.strictEqual(
      stack.getAnimations()[0],
      stackAnimation,
      'The stack animation is preserved',
    );
    assert.strictEqual(
      firstItem.getAnimations()[0],
      firstAnimation,
      'The existing card animation is preserved',
    );
    const secondItem = getRootElement().querySelector<HTMLElement>(
      `[data-test-notification="${second.id}"]`,
    );
    const entry = secondItem?.getAnimations()[0]?.effect;
    if (!(entry instanceof KeyframeEffect))
      throw new Error('Expected the new card entry animation');
    assert.true(
      String(entry.getKeyframes()[0]?.['transform']).includes('translateY(-'),
    );
    await settled();
    assert.dom('[data-test-notification]').exists({ count: 2 });
  });

  test('dismiss all retains the stack until it slides out', async function (assert) {
    await render(<template><Notifications /></template>);
    const notifications = this.owner.lookup('service:notifications');
    notifications.error('First');
    notifications.warning('Second');
    await settled();

    notifications.dismissAll();
    await renderSettled();

    assert.strictEqual(notifications.notifications.length, 0);
    assert.dom('[data-test-notification]').exists({ count: 2 });
    const stack = getRootElement().querySelector<HTMLElement>(
      '[data-test-notifications]',
    );
    const exit = stack?.getAnimations()[0]?.effect;
    if (!(exit instanceof KeyframeEffect))
      throw new Error('Expected the stack exit animation');
    assert.true(
      String(exit.getKeyframes().at(-1)?.['transform']).includes('translateX('),
    );

    await settled();
    assert.dom('[data-test-notification]').doesNotExist();
    assert.dom('[data-test-notifications]').isNotVisible();
  });

  test('new notifications survive an interrupted dismiss-all animation', async function (assert) {
    await render(<template><Notifications /></template>);
    const notifications = this.owner.lookup('service:notifications');
    notifications.error('Old');
    await settled();

    notifications.dismissAll();
    await renderSettled();
    notifications.error('New');
    await settled();

    assert.dom('[data-test-notification]').exists({ count: 1 });
    assert.dom('[data-test-notification]').includesText('New');
  });

  test('notifications queued before mounting are displayed', async function (assert) {
    this.owner.lookup('service:notifications').error('Already queued');
    await render(<template><Notifications /></template>);

    assert.dom('[data-test-notification]').includesText('Already queued');
  });
});
