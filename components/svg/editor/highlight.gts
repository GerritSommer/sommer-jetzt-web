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
  ><path stroke="none" d="M0 0h24v24H0z" /><path
      d="M3 19h4L17.5 8.5a2.828 2.828 0 1 0-4-4L3 15zm9.5-13.5 4 4m-12 4 4 4M21 15v4h-8l4-4z"
    />{{yield}}</svg>
</template>;

export default IconComponent;
