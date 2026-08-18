import type { TOC } from '@ember/component/template-only';

interface Signature {
  Element: SVGSVGElement;
  Blocks: {
    default: [];
  };
}

const IconComponent: TOC<Signature> = <template>
  <svg width="1em" height="1em" viewBox="0 0 24 24" ...attributes><path
      fill="currentColor"
      d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10m0-1.5v-17a8.5 8.5 0 1 1 0 17"
    />{{yield}}</svg>
</template>;

export default IconComponent;
