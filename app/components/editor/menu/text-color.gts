import type { TOC } from '@ember/component/template-only';

interface EditorMenuTextColorSignature {
  Blocks: {
    default: [];
  };
}

const EditorMenuTextColorComponent = <template>
  {{yield}}
</template> satisfies TOC<EditorMenuTextColorSignature>;

export default EditorMenuTextColorComponent;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Editor::Menu::TextColor': typeof EditorMenuTextColorComponent;
  }
}
