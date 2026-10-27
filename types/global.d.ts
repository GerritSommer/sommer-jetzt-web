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
import type IconsChevronDown from 'ember-ui/components/icons/chevron-down';
import type IconsChevronUp from 'ember-ui/components/icons/chevron-up';
import type IconsCircle from 'ember-ui/components/icons/circle';
import type IconsComputer from 'ember-ui/components/icons/computer';
import type IconsMoon from 'ember-ui/components/icons/moon';
import type IconsSun from 'ember-ui/components/icons/sun';
import type LayoutMain from 'ember-ui/components/layout/main';
import type Link from 'ember-ui/components/link';
import type Table from 'ember-ui/components/table';
import type TableBodyTd from 'ember-ui/components/table/body/td';
import type TableHeaderTh from 'ember-ui/components/table/header/th';
import type UiButton from 'ember-ui/components/ui/button';
import type UiDropdown from 'ember-ui/components/ui/dropdown';
import type UiInput from 'ember-ui/components/ui/input';
import type UiInputPassword from 'ember-ui/components/ui/input/password';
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
    'Icons::ChevronDown': typeof IconsChevronDown;
    'Icons::ChevronUp': typeof IconsChevronUp;
    'Icons::Circle': typeof IconsCircle;
    'Icons::Computer': typeof IconsComputer;
    'Icons::Moon': typeof IconsMoon;
    'Icons::Sun': typeof IconsSun;
    'Layout::Main': typeof LayoutMain;
    Link: typeof Link;
    Table: typeof Table;
    'Table::Body::Td': typeof TableBodyTd;
    'Table::Header::Th': typeof TableHeaderTh;
    'Ui::Button': typeof UiButton;
    'Ui::Dropdown': typeof UiDropdown;
    'Ui::Input': typeof UiInput;
    'Ui::Input::Password': typeof UiInputPassword;
    'Typography::H2': typeof TypographyH2;
    'Users::Avatar': typeof UsersAvatarComponent;
  }
}
