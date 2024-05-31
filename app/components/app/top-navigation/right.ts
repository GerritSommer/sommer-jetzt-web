import Component from '@glimmer/component';
import { service } from '@ember/service';
import type CurrentService from '../../../services/current';
import type SessionService from '../../../services/session';
import { action } from '@ember/object';

export default class AppTopNavigationRightComponent extends Component {
  @service declare session: SessionService;
  @service declare current: CurrentService;

  @action
  invalidateSession() {
    this.session.invalidate();
  }
}
