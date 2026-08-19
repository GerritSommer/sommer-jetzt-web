import type { TOC } from '@ember/component/template-only';

interface TypographyH2Signature {
  Element: HTMLHeadingElement;
  Blocks: { default: [] };
}

const TypographyH2: TOC<TypographyH2Signature> = <template>
  <h2 class="text-2xl mb-8 text-gray-600">
    {{yield}}
  </h2>
</template>;

export default TypographyH2;
