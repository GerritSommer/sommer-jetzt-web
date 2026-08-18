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
      d="M13 4v16m4-16v16m2-16H9.5a4.5 4.5 0 0 0 0 9H13"
    />{{yield}}</svg>
</template>;

export default IconComponent;
