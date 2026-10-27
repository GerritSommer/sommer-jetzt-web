import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type SessionService from '../../services/session';
import { tracked } from '@glimmer/tracking';

export default class LoginIndexController extends Controller {
  @service declare session: SessionService;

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
    } finally {
      this.isAuthenticating = false;
    }
  }
}
