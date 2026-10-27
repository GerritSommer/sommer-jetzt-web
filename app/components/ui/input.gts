import type { TOC } from '@ember/component/template-only';

export interface UiInputSignature {
  // Any blocks yielded by the component
  Blocks: {
    default: []
  };
  // The element to which `...attributes` is applied in the component template
  Element: null;
}

const UiInput: TOC<UiInputSignature> = <template>
  {{yield}}
</template>;

export default UiInput;
