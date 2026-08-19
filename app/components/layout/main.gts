import type { TOC } from '@ember/component/template-only';

interface LayoutMainSignature {
  Element: HTMLElement;
  Blocks: { default: [] };
}

export const LayoutMain: TOC<LayoutMainSignature> = <template>
  <main class="w-full max-w-7xl mx-auto px-4 py-12" ...attributes>
    {{yield}}
  </main>
</template>;

export default LayoutMain;
