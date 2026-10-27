import type { TOC } from '@ember/component/template-only';

export interface IconsChevronDownSignature {
  // Any blocks yielded by the component
  Blocks: {
    default: []
  };
  // The element to which `...attributes` is applied in the component template
  Element: SVGElement;
}

const IconsChevronDown: TOC<IconsChevronDownSignature> = <template>
  <svg width="1em" height="1em" viewBox="0 0 24 24" stroke-width="1.5" fill="none" xmlns="http://www.w3.org/2000/svg" ...attributes>
    <path d="M20 8L12 16L4 8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path>
  </svg>
</template>;

export default IconsChevronDown;
