import '@glint/environment-ember-loose';

import type { HelperLike } from '@glint/template';
import type EmberBasicDropdownRegistry from 'ember-basic-dropdown/template-registry';
import type EmberTruthRegistry from 'ember-truth-helpers/template-registry';
import type EmberFileUploadRegistry from 'ember-file-upload/template-registry';
import type { Value } from '@warp-drive/core-types/json/raw';
import type DropdownComponent from 'ember-ui/components/dropdown';
import type EditorMenuComponent from 'ember-ui/components/editor/menu';
import type EditorMenuHeadingComponent from 'ember-ui/components/editor/menu/heading';
import type EditorMenuTextColorComponent from 'ember-ui/components/editor/menu/text-color';
import type FilesUploadFileComponent from 'ember-ui/components/files/upload/file';
import type FormsInput from 'ember-ui/components/forms/input';
import type LayoutMain from 'ember-ui/components/layout/main';
import type Link from 'ember-ui/components/link';
import type Table from 'ember-ui/components/table';
import type TableBodyTd from 'ember-ui/components/table/body/td';
import type TableHeaderTh from 'ember-ui/components/table/header/th';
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
    extends EmberBasicDropdownRegistry,
      EmberTruthRegistry,
      EmberFileUploadRegistry {
    'page-title': HelperLike<{
      Args: { Positional: [title: string] };
      Return: void;
    }>;
    Dropdown: typeof DropdownComponent;
    'Editor::Menu': typeof EditorMenuComponent;
    'Editor::Menu::Heading': typeof EditorMenuHeadingComponent;
    'Editor::Menu::TextColor': typeof EditorMenuTextColorComponent;
    'Files::Upload::File': typeof FilesUploadFileComponent;
    'Forms::Input': typeof FormsInput;
    'Layout::Main': typeof LayoutMain;
    Link: typeof Link;
    Table: typeof Table;
    'Table::Body::Td': typeof TableBodyTd;
    'Table::Header::Th': typeof TableHeaderTh;
    'Typography::H2': typeof TypographyH2;
    'Users::Avatar': typeof UsersAvatarComponent;
  }
}
