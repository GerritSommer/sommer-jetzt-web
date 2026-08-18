import Component from '@glimmer/component';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type Store from '@ember-data/store';
import { modifier } from 'ember-modifier';
import { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Paragraph from '@tiptap/extension-paragraph';
import Bold from '@tiptap/extension-bold';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import Blockquote from '@tiptap/extension-blockquote';
import { Color } from '@tiptap/extension-color';
import ListItem from '@tiptap/extension-list-item';
import TextStyle from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';
import TextAlign from '@tiptap/extension-text-align';
import { tracked } from '@glimmer/tracking';
import { CodeBlockLowlight } from '@tiptap/extension-code-block-lowlight';
import { common, createLowlight } from 'lowlight';
import Dropcursor from '@tiptap/extension-dropcursor';
import Image from '@tiptap/extension-image';
import type { UploadFile } from 'ember-file-upload';
import type { File } from 'ember-ui/models/user';
import Menu from './editor/menu';
import { on } from '@ember/modifier';
import Upload from './files/upload';

export type TextAction =
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strikethrough'
  | 'link'
  | 'orderedList'
  | 'list'
  | 'blockquote'
  | 'code'
  | 'paragraph'
  | 'heading'
  | 'codeBlock'
  | 'horizontalRule'
  | 'hardBreak'
  | 'color'
  | 'highlight'
  | 'alignLeft'
  | 'alignCenter'
  | 'alignRight'
  | 'alignJustify'
  | 'undo'
  | 'redo'
  | 'toggleImagePicker';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export interface ActionOptions {
  level?: HeadingLevel;
  color?: string;
  url?: string;
}

// TODO: dropdowns for headings and colors
// images https://tiptap.dev/docs/examples/basics/images
// mentions https://tiptap.dev/docs/examples/advanced/mentions
// code highlighting https://tiptap.dev/docs/examples/advanced/syntax-highlighting

interface EditorComponentSignature {
  Args: {
    onSave: (content: string) => void;
    content: string;
    onAddImage?: (file: UploadFile) => void;
    images: File[];
    // model: ModelRegistry[keyof ModelRegistry];
  };
}

export default class EditorComponent extends Component<EditorComponentSignature> {
  <template>
    <div>
      <Menu
        @editorAction={{this.editorAction}}
        @canUndo={{this.canUndo}}
        @canRedo={{this.canRedo}}
        @hasImagePicker={{this.toggleImagePicker}}
      />
      <div {{this.setupEditor}}></div>
      <div>
        <button
          class="button primary"
          type="button"
          {{on "click" this.saveContent}}
        >
          Save post
        </button>
      </div>
    </div>
    showImagePicker
    <Upload
      @uploadImage={{@onAddImage}}
      @showModal={{this.showImagePicker}}
      @toggleModal={{this.toggleImagePicker}}
      @images={{@images}}
    />
  </template>
  @service declare store: Store;

  declare editor: Editor;

  @tracked canUndo = false;
  @tracked canRedo = false;
  @tracked showImagePicker = false;

  setupEditor = modifier((element) => {
    if (this.editor) return;

    this.editor = new Editor({
      element,
      extensions: [
        Color.configure({ types: [TextStyle.name, ListItem.name] }),
        TextStyle.configure({ types: [ListItem.name] }),
        Placeholder.configure({
          placeholder: 'Play around with the editor...',
          emptyNodeClass: 'text-gray-600',
        }),
        StarterKit.configure({
          codeBlock: false,
        }),
        CodeBlockLowlight.configure({
          lowlight: createLowlight(common),
        }),
        Paragraph.configure({
          HTMLAttributes: {
            class: 'text-gray-600',
          },
        }),
        Bold.configure({
          HTMLAttributes: {
            class: 'font-bold',
          },
        }),
        Underline,
        Link.configure({
          HTMLAttributes: {
            class:
              'inline-flex items-center gap-x-1 text-blue-500 decoration-2 hover:underline font-medium',
          },
        }),
        BulletList.configure({
          HTMLAttributes: {
            class: 'list-disc list-inside text-gray-800',
          },
        }),
        OrderedList.configure({
          HTMLAttributes: {
            class: 'list-decimal list-inside text-gray-800',
          },
        }),
        Blockquote.configure({
          HTMLAttributes: {
            class: 'text-gray-800 sm:text-xl',
          },
        }),
        TextAlign.configure({
          types: ['heading', 'paragraph'],
        }),
        Highlight,
        Image,
        Dropcursor,
      ],
      content: this.args.content,
      onUpdate: () => this.updateReactiveProperties(),
    });
  });

  @action
  updateReactiveProperties() {
    this.canUndo = this.editor?.can().chain().focus().undo().run();
    this.canRedo = this.editor?.can().chain().focus().redo().run();
  }

  // @action
  // async onAddImage(file) {
  //   const applicationAdapter = this.store.adapterFor('application');
  //   const { namespace, host } = applicationAdapter;
  //   try {
  //     const response = await file.upload(
  //       `${host}/${namespace}/blog_posts/2/upload_images`,
  //       {
  //         fileKey: 'blog_post[images]',
  //         withCredentials: true,
  //       },
  //     );
  //     const data = await response.json();
  //     if (response.ok) {
  //       const post = this.store.peekRecord('blog-post', data.data.id);
  //       debugger;
  //     } else {
  //       console.log(data);
  //     }
  //   } catch (response) {
  //     console.error(`File upload failed: ${response}`);
  //   }
  // }

  @action
  saveContent() {
    const content = this.editor.getHTML();
    this.args.onSave(content);
  }

  @action
  toggleImagePicker() {
    this.showImagePicker = !this.showImagePicker;
  }

  @action
  editorAction(action: TextAction, options: ActionOptions = {}) {
    switch (action) {
      case 'bold':
        this.editor.chain().focus().toggleBold().run();
        break;
      case 'italic':
        this.editor.chain().focus().toggleItalic().run();
        break;
      case 'underline':
        this.editor.chain().focus().toggleUnderline().run();
        break;
      case 'strikethrough':
        this.editor.chain().focus().toggleStrike().run();
        break;
      case 'link': {
        const url = window.prompt('URL');
        if (!url) break;
        this.editor
          .chain()
          .focus()
          .extendMarkRange('link')
          .setLink({ href: url })
          .run();
        break;
      }
      case 'orderedList':
        this.editor.chain().focus().toggleOrderedList().run();
        break;
      case 'list':
        this.editor.chain().focus().toggleBulletList().run();
        break;
      case 'blockquote':
        this.editor.chain().focus().toggleBlockquote().run();
        break;
      case 'code':
        this.editor.chain().focus().toggleCode().run();
        break;
      case 'paragraph':
        this.editor.chain().focus().setParagraph().run();
        break;
      case 'heading':
        {
          if (options?.level) {
            this.editor
              .chain()
              .focus()
              .toggleHeading({ level: options.level })
              .run();
          }
        }

        break;
      case 'codeBlock':
        this.editor.chain().focus().toggleCodeBlock().run();
        break;
      case 'horizontalRule':
        this.editor.chain().focus().setHorizontalRule().run();
        break;
      case 'hardBreak':
        this.editor.chain().focus().setHardBreak().run();
        break;
      case 'color':
        if (options.color) {
          this.editor.chain().focus().setColor(options.color).run();
        } else {
          this.editor.chain().focus().unsetColor().run();
        }
        break;
      case 'highlight':
        this.editor.chain().focus().toggleHighlight().run();
        break;
      case 'alignLeft':
        this.editor.chain().focus().setTextAlign('left').run();
        break;
      case 'alignCenter':
        this.editor.chain().focus().setTextAlign('center').run();
        break;
      case 'alignRight':
        this.editor.chain().focus().setTextAlign('right').run();
        break;
      case 'alignJustify':
        this.editor.chain().focus().setTextAlign('justify').run();
        break;
      case 'undo':
        this.editor.chain().focus().undo().run();
        break;
      case 'redo':
        this.editor.chain().focus().redo().run();
        break;
      case 'toggleImagePicker':
        this.toggleImagePicker();
        break;
    }
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Editor: typeof EditorComponent;
  }
}
