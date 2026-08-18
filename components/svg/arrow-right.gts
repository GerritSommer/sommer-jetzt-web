import type { TOC } from '@ember/component/template-only';

interface Signature {
  Element: SVGSVGElement;
  Blocks: {
    default: [];
  };
}

const IconComponent: TOC<Signature> = <template>
  <svg
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    class="size-6"
    viewBox="0 0 24 24"
    ...attributes
  >{{yield}}</svg>
</template>;

export default IconComponent;
