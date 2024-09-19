import '@glint/environment-ember-loose';

export interface DataArrayMeta {
  page: {
    number: number;
    size: number;
    itemsCount: number;
    pagesCount: number;
  };
  sort: {
    property: string;
    direction: string;
  };
}

import type EmberSvgJarRegistry from 'ember-svg-jar/template-registry';
import type EmberBasicDropdownRegistry from 'ember-basic-dropdown/template-registry';
import type { HelperLike } from '@glint/template';
import type EmberTruthRegistry from 'ember-truth-helpers/template-registry';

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
