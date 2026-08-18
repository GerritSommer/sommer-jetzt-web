import Component from '@glimmer/component';
import { service } from '@ember/service';
import type SessionService from '../../services/session';
import { LinkTo } from '@ember/routing';

export default class TopNavigationTabsComponent extends Component {
  <template>
    <ul
      class="flex gap-3 border-b px-10 bg-slate-50 py-2 text-sm border-t border-slate-300"
    >
      {{#if this.session.isAuthenticated}}
        <li>
          <LinkTo @route="auth.users">
            Users
          </LinkTo>
        </li>
        <li>
          <LinkTo @route="auth.blog-posts">
            Manage Blog
          </LinkTo>
        </li>
      {{/if}}
      <li>
        <LinkTo @route="design.colors">
          Design colors
        </LinkTo>
      </li>
    </ul>
  </template>
  @service declare session: SessionService;
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TopNavigationTabs: typeof TopNavigationTabsComponent;
    'TopNavigation::Tabs': typeof TopNavigationTabsComponent;
  }
}
