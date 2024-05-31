import Component from '@glimmer/component';
import { service } from '@ember/service';
import type SessionService from '../../../services/session';

export default class AppTopNavigationTabsComponent extends Component {
  @service declare session: SessionService;
}
