import type { TOC } from '@ember/component/template-only';

export interface UiInputPasswordSignature {
  // Any blocks yielded by the component
  Blocks: {
    default: []
  };
  // The element to which `...attributes` is applied in the component template
  Element: null;
}

const UiInputPassword: TOC<UiInputPasswordSignature> = <template>
  {{yield}}
</template>;

export default UiInputPassword;
