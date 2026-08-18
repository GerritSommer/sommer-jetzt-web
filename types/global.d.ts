import '@glint/environment-ember-loose';

import type EmberSvgJarRegistry from 'ember-svg-jar/template-registry';
import type { HelperLike } from '@glint/template';
import type EmberTruthRegistry from 'ember-truth-helpers/template-registry';
import type EmberFileUploadRegistry from 'ember-file-upload/template-registry';
import type DropdownTriggerModifier from 'ember-ui/modifiers/dropdown-trigger';
import type DropdownPopoverModifier from 'ember-ui/modifiers/dropdown-popover';
import type { Value } from '@warp-drive/core-types/json/raw';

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

export type QueryParams = {
  [key: string]: Value | undefined;
  page?: Record<string, Value> & { number: number; size: number };
  sort?:
    | (Record<string, Value> & {
        sortDirection: 'asc' | 'desc';
        sortProperty: string;
      })
    | string;
  search?: string;
  filter?: Record<string, string | string[]>;
};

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
