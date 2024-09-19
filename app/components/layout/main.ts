import templateOnlyComponent from '@ember/component/template-only';

interface LayoutMainSignature {
  Element: HTMLElement;
  Blocks: { default: [] };
}

const LayoutMain = templateOnlyComponent<LayoutMainSignature>();

export default LayoutMain;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Layout::Main': typeof LayoutMain;
  }
}
