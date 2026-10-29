import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';
import DarkmodeSelect from '../darkmode-select';
import { on } from '@ember/modifier';
import { LinkTo } from '@ember/routing';
import DropdownMenu from '../dropdown/menu';
import UsersAvatar from '../users/avatar';

import type SessionService from '../../services/session';
import type CurrentService from '../../services/current';

interface TopNavigationRightSignature {
  Element: HTMLUListElement;
  Blocks: { trigger: [] };
}

export default class TopNavigationRightComponent extends Component<TopNavigationRightSignature> {
  @service declare session: SessionService;
  @service declare current: CurrentService;

  @action
  invalidateSession() {
    void this.session.invalidate();
  }

  @action
  logout() {
    this.session.invalidate();
  }

  <template>
    <ul class="top-right-navigation">
      <li>
        <DarkmodeSelect />
      </li>
      <li>
        <DropdownMenu class="is-text" @label="user menu">
          <:label>
            <UsersAvatar @user={{this.current.user}} class="is-medium" />
          </:label>

          <:menu>
            <ul data-test-users-role-options>
              {{#if this.session.isAuthenticated}}
                <li>
                  <LinkTo
                    @route="auth.users.user"
                    @model={{this.current.user}}
                    class="text-blue-700"
                  >
                    {{this.current.user.name}}
                  </LinkTo>
                </li>
                <li>
                  <button
                    type="button"
                    class="dropdown-button"
                    {{on "click" this.logout}}
                  >
                    Logout
                  </button>
                </li>
              {{else}}
                <li>
                  <LinkTo @route="login">
                    Login
                  </LinkTo>
                </li>
              {{/if}}
            </ul>
          </:menu>

        </DropdownMenu>
      </li>
    </ul>
  </template>
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TopNavigationRight: typeof TopNavigationRightComponent;
    'TopNavigation::Right': typeof TopNavigationRightComponent;
  }
}
