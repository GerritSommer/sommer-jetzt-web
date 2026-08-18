import type { TemplateOnlyComponent } from '@ember/component/template-only';

interface TableBodyTdSignature {
  Element: HTMLTableCellElement;
  Blocks: { default: [] };
}

const TableBodyTd = <template>
  <td
    class="first:pl-0 last:pr-0 px-6 py-4 whitespace-nowrap text-sm text-gray-800"
    ...attributes
  >
    {{yield}}
  </td>
</template> satisfies TemplateOnlyComponent<TableBodyTdSignature>;

export default TableBodyTd;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Table::Body::Td': typeof TableBodyTd;
  }
}
