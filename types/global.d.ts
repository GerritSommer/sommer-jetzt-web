import '@glint/environment-ember-loose';

import type { HelperLike } from '@glint/template';
import type EmberTruthRegistry from 'ember-truth-helpers/template-registry';
import type EmberFileUploadRegistry from 'ember-file-upload/template-registry';
import type { Value } from '@warp-drive/core-types/json/raw';
import type TextEditorMenu from 'ember-ui/components/text-editor/menu';
import type FormsInput from 'ember-ui/components/forms/input';
import type IconsChevronDown from 'ember-ui/components/icons/chevron-down';
import type IconsChevronUp from 'ember-ui/components/icons/chevron-up';
import type IconsComputer from 'ember-ui/components/icons/computer';
import type IconsMoon from 'ember-ui/components/icons/moon';
import type IconsSun from 'ember-ui/components/icons/sun';
import type Link from 'ember-ui/components/link';
import type UiButton from 'ember-ui/components/ui/button';
import type UiDropdown from 'ember-ui/components/ui/dropdown';
import type TypographyH2 from 'ember-ui/components/typography/h2';
import type UsersAvatarComponent from 'ember-ui/components/users/avatar';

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
    extends EmberTruthRegistry, EmberFileUploadRegistry {
    'page-title': HelperLike<{
      Args: { Positional: [title: string] };
      Return: void;
    }>;
    'TextEditor::Menu': typeof TextEditorMenu;
    'Forms::Input': typeof FormsInput;
    'Icons::ChevronDown': typeof IconsChevronDown;
    'Icons::ChevronUp': typeof IconsChevronUp;
    'Icons::Computer': typeof IconsComputer;
    'Icons::Moon': typeof IconsMoon;
    'Icons::Sun': typeof IconsSun;
    Link: typeof Link;
    'Ui::Button': typeof UiButton;
    'Ui::Dropdown': typeof UiDropdown;
    'Typography::H2': typeof TypographyH2;
    'Users::Avatar': typeof UsersAvatarComponent;
  }
}
