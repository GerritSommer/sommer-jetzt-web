declare module '*.svg?component' {
  import type { TOC } from '@ember/component/template-only';

  const component: TOC<{ Element: SVGSVGElement }>;
  export default component;
}
