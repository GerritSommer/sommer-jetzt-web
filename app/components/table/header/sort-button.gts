import Component from '@glimmer/component';
import type { DataArrayMeta } from 'global';
import { LinkTo } from '@ember/routing';
import { hash } from '@ember/helper';
import eq from 'ember-truth-helpers/helpers/eq';

export interface TableHeaderSortButtonComponentSignature {
  Element: HTMLAnchorElement;
  Args: {
    property: string;
    sort: DataArrayMeta['sort'];
  };
}

export default class TableHeaderSortButtonComponent extends Component<TableHeaderSortButtonComponentSignature> {
  <template>
    <LinkTo
      @query={{hash
        sortProperty=@property
        sortDirection=this.alternateDirection
      }}
      ...attributes
      class="inline-block align-text-top bg-gradient-to-tr from-slate-50 to-slate-100 text-slate-400 rounded"
    >
      {{#if (eq this.alternateDirection "asc")}}
        down
      {{else}}
        up
      {{/if}}
      <span class="sr-only">
        sort
        {{@property}}
        {{if (eq this.alternateDirection "asc") "ascending" "descending"}}
      </span>
    </LinkTo>
  </template>
  get propertyIsSorted() {
    return this.args.sort.property === this.args.property;
  }

  get alternateDirection() {
    if (this.propertyIsSorted) {
      return this.args.sort.direction === 'asc' ? 'desc' : 'asc';
    }
    return 'desc';
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Table::Header::SortButton': typeof TableHeaderSortButtonComponent;
  }
}
