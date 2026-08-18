import pageTitle from 'ember-page-title/helpers/page-title';
import Dropdown from '../../../components/dropdown';
import { on } from '@ember/modifier';
import { LinkTo } from '@ember/routing';
import { hash } from '@ember/helper';
import SortButton from '../../../components/table/header/sort-button';
import Avatar from '../../../components/users/avatar';
import Pagination from '../../../components/table/pagination';
<template>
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

  <main>
    {{!-- <Forms::Input
    @type="search"
    @value={{this.search}}
    class="min-w-96"
    placeholder="Search"
  /> --}}
    <Dropdown>
      <:trigger as |DropdownTrigger|>
        <DropdownTrigger as |trigger|>
          <button
            class="button"
            type="button"
            {{! class="inline-flex items-center gap-1 font-medium" }}
            {{trigger.register}}
            {{on "click" trigger.onClick}}
            {{on "keydown" trigger.onKeydown}}
          >
            <span>
              Roles
            </span>
            <span>
            </span>
          </button>
        </DropdownTrigger>
      </:trigger>
      <:content as |DropdownContent|>
        <DropdownContent as |content|>
          <ul
            class="text-sm font-medium py-1.5 w-full min-w-36 bg-gradient-to-tr from-white to-slate-50 text-slate-600 border border-gray-200 shadow flex flex-col cursor-default select-none items-stretch rounded outline-none transition-colors dropdown-content"
            tabindex="-1"
            {{content.register}}
            {{on "keydown" content.onKeydown}}
          >
            <li class="px-2 py-1">
              <LinkTo @query={{hash role=""}}>
                All roles
              </LinkTo>
            </li>
            <hr />
            <li class="px-2 py-1">
              <LinkTo @query={{hash role="admin"}}>
                Admin
              </LinkTo>
            </li>
            <li class="px-2 py-1">
              <LinkTo @query={{hash role="owner"}}>
                Owner
              </LinkTo>
            </li>
            <li class="px-2 py-1">
              <LinkTo @query={{hash role="guest"}}>
                Guest
              </LinkTo>
            </li>
          </ul>
        </DropdownContent>
      </:content>
    </Dropdown>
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
                  @sort={{@controller.model.meta.sort}}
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
                  @sort={{@controller.model.meta.sort}}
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
                  @sort={{@controller.model.meta.sort}}
                  class="invisible group-hover/table-header-cell:visible"
                />
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          {{#each @controller.users as |user|}}
            <tr>
              <td scope="row">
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

      </table>
    </div>
    <Pagination @meta={{@controller.model.meta}} />
  </main>
</template>
