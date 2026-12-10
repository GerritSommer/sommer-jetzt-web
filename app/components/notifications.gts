import Component from '@glimmer/component';
import { service } from '@ember/service';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
import eq from 'ember-truth-helpers/helpers/eq';
import { tracked } from '@glimmer/tracking';
import { modifier } from 'ember-modifier';
import notificationMotion from '../modifiers/notification-motion';
import type NotificationsService from '../services/notifications';
import type { Notification } from '../services/notifications';

interface PresentedNotification extends Notification {
  isDismissing: boolean;
}

/** Displays notifications from the notification service and handles their dismissal. */
export default class NotificationsComponent extends Component {
  @service declare notifications: NotificationsService;

  @tracked presentedNotifications = this.readNotifications();

  private readNotifications(): PresentedNotification[] {
    return this.notifications.notifications.map((notification) => ({
      ...notification,
      isDismissing: false,
    }));
  }

  get hasNotifications() {
    return this.presentedNotifications.length > 0;
  }

  get isDismissing() {
    return (
      this.hasNotifications &&
      this.presentedNotifications.every(
        (notification) => notification.isDismissing,
      )
    );
  }

  observeNotifications = modifier(() =>
    this.notifications.subscribe(this.syncNotifications),
  );

  private syncNotifications = (notifications: readonly Notification[]) => {
    const active = new Set(
      notifications.map((notification) => notification.id),
    );
    const presentedIds = new Set(
      this.presentedNotifications.map((notification) => notification.id),
    );
    this.presentedNotifications = [
      ...this.presentedNotifications.map((notification) => ({
        ...notification,
        isDismissing: !active.has(notification.id),
      })),
      ...notifications
        .filter((notification) => !presentedIds.has(notification.id))
        .map((notification) => ({ ...notification, isDismissing: false })),
    ];
  };

  private finishStackExit = () => {
    if (this.isDismissing) this.presentedNotifications = [];
  };

  private finishDismissal = (id: number) => {
    this.presentedNotifications = this.presentedNotifications.filter(
      (notification) => notification.id !== id,
    );
  };

  <template>
    <section
      class="notifications"
      aria-label="Notifications"
      data-test-notifications
      hidden={{eq this.presentedNotifications.length 0}}
      {{this.observeNotifications}}
      {{notificationMotion
        (if this.hasNotifications (if this.isDismissing "exit" "enter") "idle")
        this.finishStackExit
      }}
    >
      {{#if this.hasNotifications}}
        <div class="notifications-toolbar">
          <button
            type="button"
            class="button is-pill ml-auto"
            {{on "click" this.notifications.dismissAll}}
            data-test-notifications-dismiss-all
            disabled={{this.isDismissing}}
          >
            Dismiss all
          </button>
        </div>
      {{/if}}

      <ol class="notifications-list">
        {{#each this.presentedNotifications key="id" as |notification|}}
          <li
            class="notification"
            data-notification-type={{notification.type}}
            data-test-notification={{notification.id}}
            aria-hidden={{if notification.isDismissing "true"}}
            {{notificationMotion
              (if
                this.isDismissing
                "idle"
                (if notification.isDismissing "exit" "enter")
              )
              (fn this.finishDismissal notification.id)
            }}
          >
            <div
              class="notification-content"
              role={{if (eq notification.type "error") "alert" "status"}}
              aria-atomic="true"
            >
              <span class="notification-type">{{notification.type}}</span>
              <p>{{notification.message}}</p>
            </div>
            <button
              type="button"
              class="notification-dismiss"
              aria-label="Dismiss {{notification.type}} notification"
              {{on "click" (fn this.notifications.dismiss notification.id)}}
              data-test-notification-dismiss
              disabled={{notification.isDismissing}}
            >
              <span aria-hidden="true">×</span>
            </button>
          </li>
        {{/each}}
      </ol>
    </section>
  </template>
}
