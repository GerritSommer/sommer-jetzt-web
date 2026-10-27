import type { TOC } from '@ember/component/template-only';

export interface IconsCircleSignature {
  Blocks: {
    default: []
  };
  Element: SVGElement;
}

const IconsCircle: TOC<IconsCircleSignature> = <template>
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" ...attributes>
    <path 
      d="M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z" 
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></path>
  </svg>
</template>;

export default IconsCircle;
