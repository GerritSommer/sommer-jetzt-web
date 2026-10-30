import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { registerDestructor } from '@ember/destroyable';
import { action } from '@ember/object';

export type NotificationType = 'error' | 'warning' | 'info';

export interface Notification {
  readonly id: number;
  readonly type: NotificationType;
  readonly message: string;
}

export interface NotificationOptions {
  /** Delay in milliseconds; defaults to the service's defaultTimeout. */
  timeout?: number;
  /** Set to false to keep the notification visible until manually dismissed. */
  autoDismiss?: boolean;
}

type NotificationListener = (notifications: readonly Notification[]) => void;

export default class NotificationsService extends Service {
  @tracked notifications: readonly Notification[] = [];

  defaultTimeout = 8000;

  private nextId = 1;
  private timers = new Map<number, ReturnType<typeof setTimeout>>();
  private cleanupRegistered = false;
  private listeners = new Set<NotificationListener>();

  subscribe(listener: NotificationListener) {
    this.ensureCleanup();
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  add(
    type: NotificationType,
    message: string,
    options: NotificationOptions = {},
  ) {
    const timeout =
      options.timeout === undefined ? this.defaultTimeout : options.timeout;
    if (!Number.isFinite(timeout) || timeout < 0 || timeout > 2147483647) {
      throw new RangeError(
        'Notification timeout must be a non-negative number of milliseconds up to 2147483647.',
      );
    }

    this.ensureCleanup();

    const notification: Notification = { id: this.nextId++, type, message };
    this.updateNotifications([...this.notifications, notification]);

    if (options.autoDismiss !== false) {
      this.timers.set(
        notification.id,
        setTimeout(() => this.dismiss(notification.id), timeout),
      );
    }

    return notification;
  }

  error(message: string, options: NotificationOptions = {}) {
    return this.add('error', message, options);
  }

  warning(message: string, options: NotificationOptions = {}) {
    return this.add('warning', message, options);
  }

  info(message: string, options: NotificationOptions = {}) {
    return this.add('info', message, options);
  }

  @action
  dismiss(id: number) {
    const timer = this.timers.get(id);
    if (timer !== undefined) clearTimeout(timer);
    this.timers.delete(id);
    this.updateNotifications(
      this.notifications.filter((notification) => notification.id !== id),
    );
  }

  @action
  dismissAll() {
    this.clearTimers();
    this.updateNotifications([]);
  }

  private updateNotifications(notifications: readonly Notification[]) {
    this.notifications = notifications;
    for (const listener of this.listeners) listener(notifications);
  }

  private ensureCleanup() {
    if (this.cleanupRegistered) return;
    registerDestructor(this, () => {
      this.clearTimers();
      this.listeners.clear();
    });
    this.cleanupRegistered = true;
  }

  private clearTimers() {
    for (const timer of this.timers.values()) clearTimeout(timer);
    this.timers.clear();
  }
}

declare module '@ember/service' {
  interface Registry {
    notifications: NotificationsService;
  }
}
