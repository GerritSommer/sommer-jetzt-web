import pageTitle from 'ember-page-title/helpers/page-title';
import Main from '../../../components/layout/main';
import H2 from '../../../components/typography/h2';
import Input from '../../../components/forms/input';
import { on } from '@ember/modifier';
import { fn, hash } from '@ember/helper';
import Dropdown from '../../../components/dropdown';
import { LinkTo } from '@ember/routing';
import Table from '../../../components/table';
import Th from '../../../components/table/header/th';
import Checkbox from '../../../components/forms/checkbox';
import Td from '../../../components/table/body/td';
import includes from '../../../helpers/includes';
import Pagination from '../../../components/table/pagination';
<template>
  {{pageTitle "Pocket"}}
  <div class="flex items-stretch flex-1">
    <Main class="flex-1">
      <div class="flex">
        <H2>
          {{@model.meta.pagination.records}}
          saved links
        </H2>
        <p></p>
        {{! <div class="ml-auto">
        <Link @type="button" @variant="primary" @route="auth.users.new">
          New user
        </Link>
      </div> }}
      </div>
      <div class="flex items-center gap-2 mb-8">
        <Input
          @type="search"
          @value={{@controller.search}}
          class="min-w-96"
          placeholder="Search"
        />
        {{#if @controller.isLoading}}
          is loading
        {{/if}}
        <div class="ml-auto flex gap-2 items-center">
          {{!-- <p class="text-sm">
          {{#if this.selected.length}}
            {{this.selected.length}}user selected
          {{else}}
            <i class="text-gray-400">
              nothing selected
            </i>
          {{/if}}
        </p> --}}
          <button
            class="button"
            type="button"
            disabled={{@controller.selectionEmpty}}
            {{on "click" (fn @controller.deleteItems @controller.selected)}}
            {{! class="inline-flex items-center gap-1 font-medium" }}
          >
            Delete
          </button>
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
                    {{@controller.sort}}
                  </span>
                  <span>
                    {{!-- {{svg-jar "chevron-down" class="text-lg"}} --}}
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
                    <LinkTo @query={{hash sort="newest"}}>
                      Newest
                    </LinkTo>
                  </li>
                  <hr />
                  <li class="px-2 py-1">
                    <LinkTo @query={{hash sort="oldest"}}>
                      Oldest
                    </LinkTo>
                  </li>
                  <li class="px-2 py-1">
                    <LinkTo @query={{hash sort="title"}}>
                      Title (alphabetic)
                    </LinkTo>
                  </li>
                  <li class="px-2 py-1">
                    <LinkTo @query={{hash sort="site"}}>
                      Site (alphabetic)
                    </LinkTo>
                  </li>
                </ul>
              </DropdownContent>
            </:content>
          </Dropdown>
        </div>
      </div>
      <Table>
        <:header>
          <tr>
            <Th class="group/table-header-cell">
              <Checkbox
                @isChecked={{@controller.allSelected}}
                @onChange={{@controller.selectAll}}
                @label="Select all"
                @hideLabel={{true}}
                @indeterminate={{@controller.someSelected}}
              />
            </Th>
            <Th class="group/table-header-cell">
              Preview
              {{!-- <Table::Header::SortButton
              @property="name"
              @sort={{this.meta.sort}}
              class="invisible group-hover/table-header-cell:visible"
            /> --}}
            </Th>
            <Th class="group/table-header-cell">
              <span>
                Title
              </span>
              {{!-- <Table::Header::SortButton
              @property="role"
              @sort={{this.meta.sort}}
              class="invisible group-hover/table-header-cell:visible"
            /> --}}
            </Th>
            <Th class="group/table-header-cell text-right">
              <span>
                Actions
              </span>
            </Th>
          </tr>
        </:header>
        <:body>
          {{#each @model as |pocket|}}
            <tr>
              <Td>
                <Checkbox
                  @isChecked={{includes @controller.selected pocket}}
                  @onChange={{fn @controller.select pocket}}
                  @label="Select item"
                  @hideLabel={{true}}
                />
              </Td>
              <Td>
                {{#if pocket.topImageUrl}}
                  <img
                    src={{pocket.topImageUrl}}
                    target="_blank"
                    alt
                    class="h-24 w-24 object-cover"
                  />
                {{else}}
                  <div class="h-24 w-24 rounded bg-gray-400"></div>
                {{/if}}
              </Td>
              <Td scope="row" class="font-medium">
                <a
                  href={{pocket.resolvedUrl}}
                  target="_blank"
                  class="truncate"
                  rel="noopener noreferrer"
                >
                  {{pocket.givenTitle}}
                  <br />
                  {{pocket.resolvedTitle}}
                </a>
                <p class="whitespace-normal">
                  {{pocket.excerpt}}
                </p>
              </Td>
              <Td class="text-right">
                <button
                  class="button"
                  type="button"
                  {{on "click" (fn @controller.deleteItem pocket)}}
                  {{! class="inline-flex items-center gap-1 font-medium" }}
                >
                  Delete
                </button>
              </Td>
            </tr>
          {{/each}}
        </:body>
      </Table>
      <Pagination @meta={{@model.meta}} />
    </Main>
  </div>
</template>
