import templateOnlyComponent from '@ember/component/template-only';

interface TableHeaderThSignature {
  Element: HTMLTableCellElement;
  Blocks: { default: [] };
}

const TableHeaderTh = templateOnlyComponent<TableHeaderThSignature>();

export default TableHeaderTh;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Table::Header::Th': typeof TableHeaderTh;
  }
}
