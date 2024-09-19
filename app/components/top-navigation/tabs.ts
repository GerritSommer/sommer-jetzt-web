import Component from '@glimmer/component';
import { service } from '@ember/service';
import type SessionService from '../../services/session';

export default class TopNavigationTabsComponent extends Component {
  @service declare session: SessionService;
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TopNavigationTabs: typeof TopNavigationTabsComponent;
    'TopNavigation::Tabs': typeof TopNavigationTabsComponent;
  }
}
