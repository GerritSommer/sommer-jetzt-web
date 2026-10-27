import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';
import type SessionService from '../../services/session';
import type CurrentService from '../../services/current';
import DarkmodeSelect from '../darkmode-select';
import Dropdown from '../dropdown';
import { on } from '@ember/modifier';
import Avatar from '../users/avatar';
import { LinkTo } from '@ember/routing';
import UiDropdown from 'ember-ui/components/ui/dropdown';

interface TopNavigationRightSignature {
  Element: HTMLUListElement;
  Blocks: { trigger: [] };
}

export default class TopNavigationRightComponent extends Component<TopNavigationRightSignature> {
  @service declare session: SessionService;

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
        <UiDropdown>
          <:trigger as |id|>
            <button
              type="button"
              class="darkmode-select-trigger"
              popovertarget={{id}}
              aria-label="menu"
            >
              menü
            </button>
          </:trigger>
          <:menu>
            <ul aria-label="menu options">
              <li>
                {{#if this.session.isAuthenticated}}
                  <button
                    type="button"
                    class="dropdown-button"
                    {{on "click" this.logout}}
                  >
                    Logout
                  </button>
                {{else}}
                  <LinkTo @route="login">
                    Login
                  </LinkTo>
                {{/if}}
              </li>
            </ul>
          </:menu>
        </UiDropdown>
        {{!--  <Dropdown>
          <:customTrigger as |dropdown|>
            <button
              type="button"
              data-ebd-id="{{dropdown.uniqueId}}-trigger"
              {{on "click" dropdown.actions.toggle}}
            >
              <Avatar @user={{this.current.user}} class="small" />
              <span class="sr-only">
                User settings
              </span>
            </button>
          </:customTrigger>
          <:content as |DropdownContent|>
            <DropdownContent>
              <ul>
                {{#if this.session.isAuthenticated}}
                  <li class="dropdown-menu__item">
                    <p>
                      <span class="text-xs text-gray-600">
                        Welcome
                      </span>
                      <br />
                      <LinkTo
                        @route="auth.users.user"
                        @model={{this.current.user}}
                        class="text-blue-700"
                      >
                        {{this.current.user.name}}
                      </LinkTo>
                    </p>
                  </li>
                  <li class="dropdown-menu__item">
                    <button
                      type="button"
                      class="flex gap-1 items-center w-full"
                      {{on "click" this.invalidateSession}}
                    >
                      Sign out
                      <span class="inline-block">
                      </span>
                    </button>
                  </li>
                {{else}}
                  <li class="dropdown-menu__item">
                    You are logged out:
                    <LinkTo @route="login.index" class="flex center-y gap">
                      <span>
                      </span>
                      Sign in
                    </LinkTo>
                  </li>
                {{/if}}
              </ul>
            </DropdownContent>
          </:content>
        </Dropdown> --}}
      </li>
    </ul>
  </template>
  @service declare session: SessionService;
  @service declare current: CurrentService;

  @action
  invalidateSession() {
    void this.session.invalidate();
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TopNavigationRight: typeof TopNavigationRightComponent;
    'TopNavigation::Right': typeof TopNavigationRightComponent;
  }
}
