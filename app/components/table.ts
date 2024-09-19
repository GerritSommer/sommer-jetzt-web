import templateOnlyComponent from '@ember/component/template-only';

interface TableSignature {
  Element: HTMLTableElement;
  Blocks: { header: []; body: []; footer: [] };
}

const Table = templateOnlyComponent<TableSignature>();

export default Table;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Table: typeof Table;
  }
}
