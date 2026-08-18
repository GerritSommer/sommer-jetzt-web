import type { TOC } from '@ember/component/template-only';

interface Signature {
  Element: SVGSVGElement;
  Blocks: {
    default: [];
  };
}

const IconComponent: TOC<Signature> = <template>
  <svg
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
    viewBox="0 0 24 24"
    ...attributes
  ><path d="m16 16-4-4-4 4m4-4v9" /><path
      d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"
    /><path d="m16 16-4-4-4 4" />{{yield}}</svg>
</template>;

export default IconComponent;
