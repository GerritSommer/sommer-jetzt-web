import Component from '@glimmer/component';
import { service } from '@ember/service';
import type SessionService from 'ember-simple-auth/services/session';
import type CurrentService from '../services/current';

export default class TopNavigationComponent extends Component {
  @service declare session: SessionService<object>;
  @service declare current: CurrentService;
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TopNavigation: typeof TopNavigationComponent;
  }
}
