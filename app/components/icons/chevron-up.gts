import type { TOC } from '@ember/component/template-only';

export interface IconsChevronUpSignature {
  // Any blocks yielded by the component
  Blocks: {
    default: []
  };
  // The element to which `...attributes` is applied in the component template
  Element: SVGElement;
}

const IconsChevronUp: TOC<IconsChevronUpSignature> = <template>
  <svg width="1em" height="1em" viewBox="0 0 24 24" stroke-width="1.5" fill="none" xmlns="http://www.w3.org/2000/svg" ...attributes>
    <path d="M4 16L12 8L20 16" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path>
  </svg>
</template>;

export default IconsChevronUp;
