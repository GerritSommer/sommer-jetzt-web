import type { TOC } from '@ember/component/template-only';

interface TableBodyTdSignature {
  Element: HTMLTableCellElement;
  Blocks: { default: [] };
}

const TableBodyTd: TOC<TableBodyTdSignature> = <template>
  <td
    class="first:pl-0 last:pr-0 px-6 py-4 whitespace-nowrap text-sm text-gray-800"
    ...attributes
  >
    {{yield}}
  </td>
</template>;

export default TableBodyTd;
