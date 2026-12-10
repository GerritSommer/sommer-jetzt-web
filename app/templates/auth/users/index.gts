import pageTitle from 'ember-page-title/helpers/page-title';
import { LinkTo } from '@ember/routing';
import SortButton from '../../../components/table/header/sort-button';
import Avatar from '../../../components/users/avatar';
import Pagination from '../../../components/table/pagination';
import Input from '../../../components/forms/input';
import { hash } from '@ember/helper';
import DropdownMenu from 'ember-ui/components/dropdown/menu';
import IconsKebab from 'ember-ui/components/icons/kebab';
import eq from 'ember-truth-helpers/helpers/eq';
import or from 'ember-truth-helpers/helpers/or';

import type { TOC } from '@ember/component/template-only';
import type EmberArray from '@ember/array';
import type AuthUsersIndexController from '../../../controllers/auth/users/index';
import type UserModel from '../../../models/user';
import type { DataArrayMeta } from 'global';

interface AuthUsersIndexTemplateSignature {
  Args: {
    controller: AuthUsersIndexController;
    model: EmberArray<UserModel> & { meta: DataArrayMeta };
  };
}

const AuthUsersIndexTemplate: TOC<AuthUsersIndexTemplateSignature> = <template>
  {{pageTitle "Users"}}

  <aside>
    <nav aria-label="sub-navigation">
      <ul>
        <li>Users</li>
        <li>Manage blog posts</li>
        <li>Design colors</li>
      </ul>
    </nav>
  </aside>

  <main class="flex flex-column">
    <section class="container flex gap-2">
      <Input
        @type="search"
        @value={{@controller.search}}
        class="min-w-96 input"
        placeholder="Search"
        aria-label="Search users"
      />
      <DropdownMenu class="is-pill">
        <:label>
          {{or @controller.role "Role"}}
        </:label>
        <:menu>
          <ul data-test-users-role-options>
            <li>
              <LinkTo
                @query={{hash role="" number=1}}
                class={{if (eq @controller.role "") "is-active"}}
              >
                all
              </LinkTo>
            </li>
            <li>
              <LinkTo
                @query={{hash role="admin" number=1}}
                class="{{if (eq @controller.role 'admin') 'is-active'}}"
              >
                admin
              </LinkTo>
            </li>
            <li>
              <LinkTo
                @query={{hash role="owner" number=1}}
                class="{{if (eq @controller.role 'owner') 'is-active'}}"
              >
                owner
              </LinkTo>
            </li>
            <li>
              <LinkTo
                @query={{hash role="guest" number=1}}
                class="{{if (eq @controller.role 'guest') 'is-active'}}"
              >
                guest
              </LinkTo>
            </li>
          </ul>
        </:menu>
      </DropdownMenu>

    </section>
    <div
      class="table-wrapper"
      tabindex="0"
      role="region"
      aria-labelledby="tableCaption_01"
    >
      <table class="is-loading">
        <thead>
          <tr>
            <th scope="col">
              <div class="flex gap-2 center-y">
                <span>Name</span>
                <SortButton @property="name" @sort={{@model.meta.sort}} />
              </div>
            </th>

            <th scope="col">
              <div class="flex gap-2 center-y">
                <span>
                  Role
                </span>
                <SortButton @property="role" @sort={{@model.meta.sort}} />
              </div>
            </th>

            <th scope="col">
              <div class="flex gap-2 center-y is-right-aligned">
                <span>
                  Last updated
                </span>
                <SortButton @property="updatedAt" @sort={{@model.meta.sort}} />
              </div>
            </th>

            <th scope="col">
              <div class="flex gap-2 center-y is-right-aligned">
                <span>
                  Created
                </span>
                <SortButton @property="createdAt" @sort={{@model.meta.sort}} />
              </div>
            </th>

            <th scope="col">
              <div class="flex gap-2 center-y is-right-aligned">
                <span>
                  actions
                </span>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          {{#each @model as |user|}}
            <tr>
              <td>
                <LinkTo
                  @route="auth.users.user"
                  @model={{user}}
                  class="flex gap-2 center-y link"
                >
                  <Avatar @user={{user}} class="is-medium" />
                  <span>{{user.name}}</span>
                </LinkTo>
              </td>
              <td class="flex center-y">
                {{user.role}}
              </td>
              <td>
                <div class="flex center-y is-right-aligned">
                  {{@controller.formatDate user.updatedAt}}
                </div>
              </td>
              <td>
                <div class="flex center-y is-right-aligned">
                  {{@controller.formatDate user.createdAt}}
                </div>
              </td>
              <th class="is-right-aligned">
                <DropdownMenu @label="actions {{user.name}}" class="is-text">
                  <:label>
                    <IconsKebab height="1em" width="1em" />
                  </:label>
                  <:menu>
                    <ul>
                      <li>
                        <button class="dropdown-button" type="button">
                          option 1
                        </button>
                      </li>
                    </ul>
                  </:menu>
                </DropdownMenu>
              </th>
            </tr>
          {{else}}
            <tr class="empty-table-row">
              <td colspan="4">
                No users found
              </td>
            </tr>
          {{/each}}
        </tbody>
      </table>
    </div>
    <Pagination @meta={{@model.meta}} />
  </main>
</template>;

export default AuthUsersIndexTemplate;
