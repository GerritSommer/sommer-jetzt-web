import templateOnlyComponent from '@ember/component/template-only';

interface TableBodyTdSignature {
  Element: HTMLTableCellElement;
  Blocks: { default: [] };
}

const TableBodyTd = templateOnlyComponent<TableBodyTdSignature>();

export default TableBodyTd;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Table::Body::Td': typeof TableBodyTd;
  }
}
