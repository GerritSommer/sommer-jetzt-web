import type { TemplateOnlyComponent } from '@ember/component/template-only';

interface TableSignature {
  Element: HTMLTableElement;
  Blocks: { header: []; body: []; footer: [] };
}

const Table = <template>
  <table class="min-w-full w-full table-auto divide-y divide-gray-300 bg-white">
    {{#if (has-block "header")}}
      <thead>
        {{yield to="header"}}
      </thead>
    {{/if}}
    {{#if (has-block "body")}}
      <tbody class="divide-y divide-gray-200">
        {{yield to="body"}}
      </tbody>
    {{/if}}
    {{#if (has-block "footer")}}
      {{yield to="footer"}}
    {{/if}}
  </table>
</template> satisfies TemplateOnlyComponent<TableSignature>;

export default Table;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Table: typeof Table;
  }
}
