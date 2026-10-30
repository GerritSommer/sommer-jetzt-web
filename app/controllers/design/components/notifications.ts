import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type NotificationsService from 'ember-ui/services/notifications';

export default class DesignComponentsNotificationsController extends Controller {
  @service declare notifications: NotificationsService;

  @action
  addNotification(type: string, message: string) {
    this.notifications.add(type, message);
  }
}
