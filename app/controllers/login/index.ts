import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type SessionService from '../../services/session';
import type NotificationsService from '../../services/notifications';
import { tracked } from '@glimmer/tracking';

export default class LoginIndexController extends Controller {
  @service declare session: SessionService;
  @service declare notifications: NotificationsService;

  @tracked name = '';
  @tracked password = '';
  @tracked isAuthenticating = false;

  @action
  async signIn(event: SubmitEvent) {
    event.preventDefault();
    this.isAuthenticating = true;
    try {
      await this.session.authenticate('authenticator:http-cookie', {
        name: this.name,
        password: this.password,
      });
    } catch {
      this.notifications.error(
        'Unable to sign in. Check your credentials and connection, then try again.',
      );
    } finally {
      this.isAuthenticating = false;
    }
  }
}
