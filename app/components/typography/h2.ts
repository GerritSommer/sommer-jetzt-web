import templateOnlyComponent from '@ember/component/template-only';

interface TypographyH2Signature {
  Element: HTMLHeadingElement;
  Blocks: { default: [] };
}

const TypographyH2 = templateOnlyComponent<TypographyH2Signature>();

export default TypographyH2;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Typography::H2': typeof TypographyH2;
  }
}
