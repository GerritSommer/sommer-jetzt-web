import type { TemplateOnlyComponent } from '@ember/component/template-only';

interface LayoutMainSignature {
  Element: HTMLElement;
  Blocks: { default: [] };
}

const LayoutMain = <template>
  <main class="w-full max-w-7xl mx-auto px-4 py-12" ...attributes>
    {{yield}}
  </main>
</template> satisfies TemplateOnlyComponent<LayoutMainSignature>;

export default LayoutMain;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Layout::Main': typeof LayoutMain;
  }
}
