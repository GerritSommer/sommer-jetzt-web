import '@glint/environment-ember-loose';

import type EmberSvgJarRegistry from 'ember-svg-jar/template-registry';
import type EmberBasicDropdownRegistry from 'ember-basic-dropdown/template-registry';
import type { HelperLike } from '@glint/template';
import type EmberTruthRegistry from 'ember-truth-helpers/template-registry';

export interface DataArrayMeta {
  pagination: {
    current: number;
    perPage: number;
    records: number;
    first?: number;
    last?: number;
    next?: number;
    prev?: number;
  };
  sort: {
    direction: 'asc' | 'desc';
    property: string;
  };
  // page: {
  //   number: number;
  //   size: number;
  //   itemsCount: number;
  //   pagesCount: number;
  // };
  // sort: {
  //   property: string;
  //   direction: string;
  // };
}

export interface CollectionQueryParams {
  page?: { number: number; size: number };
  sort?: { sortDirection: string; sortProperty: string };
  filter?: Record<string, string>;
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry
    extends EmberBasicDropdownRegistry,
      EmberSvgJarRegistry,
      EmberTruthRegistry {
    'page-title': HelperLike<{
      Args: { Positional: [title: string] };
      Return: void;
    }>;
  }
}
