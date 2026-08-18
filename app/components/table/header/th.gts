import type { TemplateOnlyComponent } from '@ember/component/template-only';

interface TableHeaderThSignature {
  Element: HTMLTableCellElement;
  Blocks: { default: [] };
}

const TableHeaderTh = <template>
  <th
    scope="col"
    ...attributes
    class="gap-2 first:pl-0 last:pr-0 px-6 py-4 text-start text-xs font-medium text-gray-400 leading-5 uppercase"
  >
    {{yield}}
  </th>
</template> satisfies TemplateOnlyComponent<TableHeaderThSignature>;

export default TableHeaderTh;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Table::Header::Th': typeof TableHeaderTh;
  }
}
