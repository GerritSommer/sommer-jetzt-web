import Component from '@glimmer/component';
import type { DataArrayMeta } from 'global';

export interface TableHeaderSortButtonComponentSignature {
  Element: HTMLAnchorElement;
  Args: {
    property: string;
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
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Table::Header::SortButton': typeof TableHeaderSortButtonComponent;
  }
}
