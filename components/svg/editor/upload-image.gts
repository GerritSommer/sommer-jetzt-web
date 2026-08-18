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
  ><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle
      cx="8.5"
      cy="8.5"
      r="1.5"
    /><path d="m21 15-5-5L5 21" />{{yield}}</svg>
</template>;

export default IconComponent;
