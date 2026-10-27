import type { TOC } from '@ember/component/template-only';

export interface IconsComputerSignature {
  // Any blocks yielded by the component
  Blocks: {
    default: [];
  };
  // The element to which `...attributes` is applied in the component template
  Element: SVGElement;
}

const IconsComputer: TOC<IconsComputerSignature> = <template>
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    ...attributes
  >
    <path
      d="M9 16V17.1716C9 18.9826 8.28058 20.7194 7 22H17C15.7194 20.7194 15 18.9826 15 17.1716V16M4 16H20C21.1046 16 22 15.1046 22 14V4C22 2.89543 21.1046 2 20 2H4C2.89543 2 2 2.89543 2 4V14C2 15.1046 2.89543 16 4 16Z"
    ></path>
  </svg>
</template>;

export default IconsComputer;
