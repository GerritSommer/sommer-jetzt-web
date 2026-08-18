import type { TOC } from '@ember/component/template-only';

interface Signature {
  Element: SVGSVGElement;
  Blocks: {
    default: [];
  };
}

const IconComponent: TOC<Signature> = <template>
  <svg width="1em" height="1em" viewBox="0 0 256 256" ...attributes><path
      fill="none"
      d="M0 0h256v256H0z"
    /><path
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="16"
      d="M240 160H16m192 40H48m18-40a64 64 0 1 1 124 0M80 40l8 16M24 96l16 8m192-8-16 8m-40-64-8 16"
    />{{yield}}</svg>
</template>;

export default IconComponent;
