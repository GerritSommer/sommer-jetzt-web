import Component from '@glimmer/component';
import { service } from '@ember/service';
import type CurrentService from '../../../services/current';
import type SessionService from '../../../services/session';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';

export default class AppTopNavigationRightComponent extends Component {
  @service declare session: SessionService;
  @service declare current: CurrentService;

  @tracked icon = 'theme-auto';

  @action
  invalidateSession() {
    this.session.invalidate();
  }

  @action
  toggleIcon() {
    if (this.icon === 'theme-auto') {
      this.icon = 'theme-dark';
    } else if (this.icon === 'theme-dark') {
      this.icon = 'theme-light';
    } else {
      this.icon = 'theme-auto';
    }
  }
}
