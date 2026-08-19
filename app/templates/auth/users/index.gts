import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import type EmberArray from '@ember/array';
import type AuthUsersIndexController from '../../../controllers/auth/users/index';
import type UserModel from '../../../models/user';
import type { DataArrayMeta } from 'global';
import { LinkTo } from '@ember/routing';
import SortButton from '../../../components/table/header/sort-button';
import Avatar from '../../../components/users/avatar';
import Pagination from '../../../components/table/pagination';
import Input from '../../../components/forms/input';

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

  <main class="has-no-overflowx">
    <Input
      @type="search"
      @value={{@controller.search}}
      class="min-w-96"
      placeholder="Search"
    />
    <div
      class="table-wrapper"
      tabindex="0"
      role="region"
      aria-labelledby="tableCaption_01"
    >
      <table>
        <caption id="tableCaption_01">Users</caption>
        <thead>
          <tr>
            <th scope="col">
              <div class="flex gap-2 center-y">
                <span>Name</span>
                <SortButton
                  @property="name"
                  @sort={{@model.meta.sort}}
                  class="invisible group-hover/table-header-cell:visible"
                />
              </div>
            </th>

            <th scope="col">
              <div class="flex gap-2 center-y">
                <span>
                  Role
                </span>
                <SortButton
                  @property="role"
                  @sort={{@model.meta.sort}}
                  class="invisible group-hover/table-header-cell:visible"
                />
              </div>
            </th>

            <th scope="col">
              <div class="flex gap-2 center-y is-right-aligned">
                <span>
                  Last updated
                </span>
                <SortButton
                  @property="updatedAt"
                  @sort={{@model.meta.sort}}
                  class="invisible group-hover/table-header-cell:visible"
                />
              </div>
            </th>

            <th scope="col">
              <div class="flex gap-2 center-y is-right-aligned">
                <span>
                  Created
                </span>
                <SortButton
                  @property="createdAt"
                  @sort={{@model.meta.sort}}
                  class="invisible group-hover/table-header-cell:visible"
                />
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
                  class="flex gap-2 center-y"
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
            </tr>
          {{/each}}
        </tbody>
        <tfoot>
          <Pagination @meta={{@model.meta}} />
        </tfoot>
      </table>
    </div>
  </main>
</template>;

export default AuthUsersIndexTemplate;
