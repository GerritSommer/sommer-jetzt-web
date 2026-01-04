import '@glint/environment-ember-loose';

import type EmberSvgJarRegistry from 'ember-svg-jar/template-registry';
import type { HelperLike } from '@glint/template';
import type EmberTruthRegistry from 'ember-truth-helpers/template-registry';
import type EmberFileUploadRegistry from 'ember-file-upload/template-registry';
import type DropdownTriggerModifier from 'ember-ui/modifiers/dropdown-trigger';
import type DropdownPopoverModifier from 'ember-ui/modifiers/dropdown-popover';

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
}

export interface QueryParams {
  page?: { number: number; size: number };
  sort?: { sortDirection: string; sortProperty: string };
  filter?: Record<string, string>;
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry
    extends EmberSvgJarRegistry, EmberTruthRegistry, EmberFileUploadRegistry {
    'page-title': HelperLike<{
      Args: { Positional: [title: string] };
      Return: void;
    }>;
    'dropdown-trigger': typeof DropdownTriggerModifier;
    'dropdown-popover': typeof DropdownPopoverModifier;
  }
}
