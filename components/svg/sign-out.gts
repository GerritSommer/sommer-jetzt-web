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
      d="M112 40H48v176h64m0-88h112m-40-40 40 40-40 40"
    />{{yield}}</svg>
</template>;

export default IconComponent;
