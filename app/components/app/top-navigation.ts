import Component from '@glimmer/component';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type SessionService from 'ember-simple-auth/services/session';
import type CurrentService from '../../services/current';

export default class AppTopNavigationComponent extends Component {
  @service declare session: SessionService<object>;
  @service declare current: CurrentService;
}
