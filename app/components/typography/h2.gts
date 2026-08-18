import type { TemplateOnlyComponent } from '@ember/component/template-only';

interface TypographyH2Signature {
  Element: HTMLHeadingElement;
  Blocks: { default: [] };
}

const TypographyH2 = <template>
  <h2 class="text-2xl mb-8 text-gray-600">
    {{yield}}
  </h2>
</template> satisfies TemplateOnlyComponent<TypographyH2Signature>;

export default TypographyH2;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Typography::H2': typeof TypographyH2;
  }
}
