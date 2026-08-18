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
      d="M24 128h112M96 88l40 40-40 40m40-128h64v176h-64"
    />{{yield}}</svg>
</template>;

export default IconComponent;
