import Component from '@glimmer/component';
import { service } from '@ember/service';
import type SessionService from 'ember-simple-auth/services/session';
import type CurrentService from '../services/current';
import { LinkTo } from '@ember/routing';
import Right from './top-navigation/right';

/** Renders the main navigation and shows authenticated destinations when signed in. */
export default class TopNavigationComponent extends Component {
  @service declare session: SessionService;

  <template>
    <header class="top-navigation">
      <nav aria-label="settings navigation">
        <h1>
          <LinkTo @route="application" class="text-color-brand">
            <span>
              sommer
              <small>
                .jetzt
              </small>
            </span>
          </LinkTo>
        </h1>
        <ul>
          <li>
            <LinkTo
              @route="application"
              @activeClass="is-active"
              @current-when="index.index"
            >
              Home
            </LinkTo>
          </li>
          {{#if this.session.isAuthenticated}}
            <li>
              <LinkTo
                @route="auth"
                @activeClass="is-active"
                @current-when="auth.index"
              >
                Admin
              </LinkTo>
            </li>
            <li>
              <LinkTo @route="auth.users" @activeClass="is-active">
                Users
              </LinkTo>
            </li>
            <li>
              <LinkTo @route="auth.blog-posts" @activeClass="is-active">
                Blog
              </LinkTo>
            </li>
            <li>
              <LinkTo @route="design.colors" @activeClass="is-active">
                Design colors
              </LinkTo>
            </li>
            <li>
              <LinkTo @route="design.components" @activeClass="is-active">
                Components
              </LinkTo>
            </li>
          {{else}}
            <li>
              <LinkTo @route="design.components" @activeClass="is-active">
                Components
              </LinkTo>
            </li>
          {{/if}}
        </ul>
        <Right />
      </nav>

    </header>
  </template>
  @service declare session: SessionService<object>;
  @service declare current: CurrentService;
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TopNavigation: typeof TopNavigationComponent;
  }
}
