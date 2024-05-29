import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type SessionService from 'ember-simple-auth/services/session';
import type CurrentService from '../services/current';

export default class ApplicationController extends Controller {
  @service declare session: SessionService<object>;
  @service declare current: CurrentService;

  @action
  invalidateSession() {
    this.session.invalidate();
  }

}
