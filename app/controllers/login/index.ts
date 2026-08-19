import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type SessionService from '../../services/session';
import { tracked } from '@glimmer/tracking';

export default class LoginIndexController extends Controller {
  @service declare session: SessionService;

  @tracked name = '';
  @tracked password = '';

  @action
  signIn(event: SubmitEvent) {
    event.preventDefault();
    void this.session.authenticate('authenticator:http-cookie', {
      name: this.name,
      password: this.password,
    });
  }
}
