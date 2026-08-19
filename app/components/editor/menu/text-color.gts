import type { TOC } from '@ember/component/template-only';

interface EditorMenuTextColorSignature {
  Blocks: {
    default: [];
  };
}

const EditorMenuTextColorComponent: TOC<EditorMenuTextColorSignature> =
  <template>
    <span>{{yield}}</span>
  </template>;

export default EditorMenuTextColorComponent;
