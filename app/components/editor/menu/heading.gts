import type { TOC } from '@ember/component/template-only';

interface EditorMenuHeadingSignature {
  Blocks: {
    default: [];
  };
}

const EditorMenuHeadingComponent = <template>
  {{yield}}
</template> satisfies TOC<EditorMenuHeadingSignature>;

export default EditorMenuHeadingComponent;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Editor::Menu::Heading': typeof EditorMenuHeadingComponent;
  }
}
