import Component from '@glimmer/component';
import { EditorContent, useEditor } from 'ember-tiptap';
import StarterKit from '@tiptap/starter-kit';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import lowlight from '../utils/code-highlighting';
import Menu from './text-editor/menu';

interface TextEditorSignature {
  Args: {
    /** Called with the current HTML after the document changes. */
    onChange?: (content: string) => void;
    /** Initial HTML to load into the editor. */
    content: string;
  };
}

/** Rich-text editor with a formatting toolbar and syntax-highlighted code blocks. */
export default class TextEditor extends Component<TextEditorSignature> {
  editor = useEditor(this, {
    editable: true,
    injectCSS: false,
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-label': 'Post body',
        'aria-multiline': 'true',
      },
    },
    extensions: [
      StarterKit.configure({ codeBlock: false }),
      CodeBlockLowlight.configure({ lowlight }),
    ],
    content: this.args.content,
    onUpdate: ({ editor }) => this.args.onChange?.(editor.getHTML()),
  });

  <template>
    <div class="text-editor">
      <Menu @editor={{this.editor}} />
      <EditorContent @editor={{this.editor}} />
    </div>
  </template>
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TextEditor: typeof TextEditor;
  }
}
