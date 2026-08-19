import type { TOC } from '@ember/component/template-only';

interface EditorMenuHeadingSignature {
  Blocks: {
    default: [];
  };
}

const EditorMenuHeadingComponent: TOC<EditorMenuHeadingSignature> = <template>
  <span>{{yield}}</span>
</template>;

export default EditorMenuHeadingComponent;
