import templateOnlyComponent from '@ember/component/template-only';
import type { ActionOptions, TextAction } from '../editor';

interface EditorMenuSignature {
  Element: HTMLElement;
  // Blocks: { header: []; body: []; footer: [] };
  Args: {
    editorAction: (action: TextAction) => void;
    canUndo?: boolean;
    canRedo?: boolean;
    hasImagePicker?: () => void;
  };
}

const EditorMenuComponent = templateOnlyComponent<EditorMenuSignature>();

export default EditorMenuComponent;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Editor::Menu': typeof EditorMenuComponent;
  }
}
