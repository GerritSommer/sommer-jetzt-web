import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';
import type SessionService from '../../services/session';
import type CurrentService from '../../services/current';

interface TopNavigationRightSignature {
  Element: HTMLUListElement;
  Blocks: { trigger: [] };
}

export default class TopNavigationRightComponent extends Component<TopNavigationRightSignature> {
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

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TopNavigationRight: typeof TopNavigationRightComponent;
    'TopNavigation::Right': typeof TopNavigationRightComponent;
  }
}
