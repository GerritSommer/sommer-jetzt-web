import type { TOC } from '@ember/component/template-only';

interface IconsKebabSignature {
  Element: SVGSVGElement;
}

const IconsKebab: TOC<IconsKebabSignature> = <template>
  <svg
    class="icon-kebab"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    ...attributes
  >
    <circle cx="12" cy="12" r="2" />
    <g class="icon-kebab-orbit">
      <circle class="icon-kebab-dot is-top-left" cx="12" cy="12" r="2" />
      <circle class="icon-kebab-dot is-top-right" cx="12" cy="12" r="2" />
      <circle class="icon-kebab-dot is-bottom-left" cx="12" cy="12" r="2" />
      <circle class="icon-kebab-dot is-bottom-right" cx="12" cy="12" r="2" />
    </g>
  </svg>
</template>;

export default IconsKebab;
