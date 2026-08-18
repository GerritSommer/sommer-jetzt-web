import type { TOC } from '@ember/component/template-only';

interface Signature {
  Element: SVGSVGElement;
  Blocks: {
    default: [];
  };
}

const IconComponent: TOC<Signature> = <template>
  <svg stroke-width="12" viewBox="0 0 256 256" ...attributes><path
      fill="none"
      d="M0 0h256v256H0z"
    /><circle
      cx="128"
      cy="128"
      r="96"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
    /><circle
      cx="128"
      cy="120"
      r="40"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
    /><path
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M63.8 199.37a72 72 0 0 1 128.4 0"
    />{{yield}}</svg>
</template>;

export default IconComponent;
