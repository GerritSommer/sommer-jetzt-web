import Component from '@glimmer/component';
import type { DataArrayMeta } from 'global';
import { LinkTo } from '@ember/routing';
import { hash } from '@ember/helper';
import eq from 'ember-truth-helpers/helpers/eq';
import IconsChevronDown from 'ember-ui/components/icons/chevron-down';
import IconsChevronUp from 'ember-ui/components/icons/chevron-up';

export interface TableHeaderSortButtonComponentSignature {
  Element: HTMLAnchorElement;
  Args: {
    /** Field to sort by when the link is activated. */
    property: string;
    /** Current sort field and direction, used to determine the next direction. */
    sort: DataArrayMeta['sort'];
  };
}

export default class TableHeaderSortButtonComponent extends Component<TableHeaderSortButtonComponentSignature> {
  get propertyIsSorted() {
    return this.args.sort.property === this.args.property;
  }

  get alternateDirection() {
    if (this.propertyIsSorted) {
      return this.args.sort.direction === 'asc' ? 'desc' : 'asc';
    }
    return 'desc';
  }

  <template>
    <LinkTo
      @query={{hash
        sortProperty=@property
        sortDirection=this.alternateDirection
      }}
      ...attributes
      class="button is-transparent"
    >
      {{#if (eq this.alternateDirection "asc")}}
        <IconsChevronDown class="font-size-s" stroke-width=".3em" />
      {{else}}
        <IconsChevronUp class="font-size-s" stroke-width=".3em" />
      {{/if}}
      <span class="sr-only">
        sort
        {{@property}}
        {{if (eq this.alternateDirection "asc") "ascending" "descending"}}
      </span>
    </LinkTo>
  </template>
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Table::Header::SortButton': typeof TableHeaderSortButtonComponent;
  }
}
